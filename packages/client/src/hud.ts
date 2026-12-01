/**
 * HUD (RADAR.md §4): red-tinted top band with heading-up radar, score/lives/
 * clock, reticle/reload/elevation, status blocks, killfeed, hit direction.
 * Canvas 2D — light, crisp, no extra three.js scene.
 */
import type { Known } from '@vectorzone/sim';
import type { Palette } from './palette';
import { HIT_FLASH_MS, projectRadar, radarDirectionYaw, radarPointer, radarViewHeading } from './radar';

export interface HudMissile {
  id: number;
  x: number;
  z: number;
  heading: number;
  targeted: boolean;
  scale: number;
  mode: 'cruise' | 'attack';
}

export interface HudState {
  tick: number;
  heading: number;
  turretYaw: number;
  x: number;
  z: number;
  radarRange: number;
  known: Map<number, Known> | undefined;
  tankHeadings: Map<number, number>;
  tankTurrets: Map<number, number>;
  missiles: HudMissile[];
  missileLocks: number;
  scanners: { x: number; z: number }[];
  scanPulses: { x: number; z: number; progress: number }[];
  bomber: { x: number; z: number; heading: number } | null;
  bomberBlip: boolean;
  superIds: Set<number>;
  storm: boolean;
  score: number;
  lives: number;
  mode: 'ffa' | 'tdm';
  teamScores: [number, number];
  allies: { id: number; x: number; z: number; heading: number; turretYaw: number; super: boolean }[];
  bases: { team: number; x: number; z: number; radius: number }[];
  captures: { baseTeam: number; stage: number; progress: number; attackers: number; defenders: number }[];
  repairing: boolean;
  cooldownFrac: number;
  secondsLeft: number;
  palette: Palette;
  alive: boolean;
  status: { hull: number; core: number; drive: number; weapon: number };
  killfeed: { text: string; born: number }[];
  hitFlash: { angle: number; born: number } | null;
  threatBearing: { angle: number; progress: number } | null;
  elevation: number;
  selfDestructSeconds: number | null;
  spectator: { label: string; secondsLeft: number } | null;
  deathcam: string | null;
  respawnReady: boolean;
  ability: { code: string; charges: number; cooldownFrac: number } | null;
  mineBlips: { x: number; z: number; armed: boolean }[];
  caltropBlips: { x: number; z: number }[];
  shieldLines: { ax: number; az: number; bx: number; bz: number }[];
  streak: number;
  powerups: { missile: boolean; supertank: boolean; bomber: boolean };
  bomberRun: boolean;
  now: number;
}

const RADAR_R = 58;
const RADAR_TOP = 12;
const CAPTURE_TOP = RADAR_TOP + RADAR_R * 2 + 18;
const KILLFEED_TOP = 62;
const ENEMY_REDS = [0xff4433, 0xff6b3d, 0xc62828, 0xff8a65, 0xb71c1c];

/** Enemy blips are shades of red, never phosphate green. */
export function enemyColor(id: number, alpha = 255, superTank = false): string {
  const base = superTank ? 0xff2d2d : ENEMY_REDS[Math.abs(id) % ENEMY_REDS.length];
  return '#' + base.toString(16).padStart(6, '0') + Math.max(0, Math.min(255, alpha)).toString(16).padStart(2, '0');
}

/** Persistent lock text and flash intensity; driven by live missile count. */
export function missileLockLabel(count: number): string {
  return count > 1 ? `MISSILE LOCK ×${count}` : 'MISSILE LOCK';
}

export function missileLockPulse(now: number): number {
  return 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(now / 120));
}

export function createHud(): {
  canvas: HTMLCanvasElement;
  draw(s: HudState): void;
  alert(text: string): void;
} {
  const canvas = document.createElement('canvas');
  canvas.id = 'hud';
  document.body.append(canvas);
  const ctx = canvas.getContext('2d')!;

  const alerts = document.createElement('div');
  alerts.id = 'alerts';
  document.body.append(alerts);

  const resize = () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  };
  resize();
  window.addEventListener('resize', resize);

  function alert(text: string): void {
    const el = document.createElement('div');
    el.className = 'alert';
    el.textContent = text;
    alerts.append(el);
    setTimeout(() => el.remove(), 4200);
    while (alerts.children.length > 3) alerts.firstChild?.remove();
  }

  function triangle(px: number, py: number, angle: number, size: number, color: string): void {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(px + Math.sin(angle) * size, py - Math.cos(angle) * size);
    ctx.lineTo(px + Math.sin(angle + 2.55) * size * 0.75, py - Math.cos(angle + 2.55) * size * 0.75);
    ctx.lineTo(px + Math.sin(angle - 2.55) * size * 0.75, py - Math.cos(angle - 2.55) * size * 0.75);
    ctx.closePath();
    ctx.fill();
  }

  function draw(s: HudState): void {
    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);
    const P = s.palette;
    const hud = P.hud;
    const viewHeading = radarViewHeading(s.heading, s.turretYaw);

    const cx = w / 2;
    const cy = RADAR_TOP + RADAR_R;
    ctx.strokeStyle = hud + 'aa';
    ctx.beginPath();
    ctx.arc(cx, cy, RADAR_R, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = hud + '44';
    ctx.beginPath();
    ctx.arc(cx, cy, (RADAR_R * 30) / s.radarRange, 0, Math.PI * 2);
    ctx.stroke();
    // turret-aligned pointer (was a cosmetic time-driven sweep that appeared
    // to move opposite the gun)
    const sweep = radarDirectionYaw(viewHeading, viewHeading);
    const pointer = radarPointer(sweep, RADAR_R);
    ctx.strokeStyle = hud + '55';
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + pointer.x, cy + pointer.y);
    ctx.stroke();

    const place = (x: number, z: number) => {
      const p = projectRadar(x - s.x, z - s.z, viewHeading, s.radarRange, RADAR_R - 3);
      return { x: cx + p.x, y: cy + p.y };
    };

    if (!s.storm) {
      // TDM bases: green friendly, red enemy, drawn under contacts.
      for (const b of s.bases) {
        if (Math.hypot(b.x - s.x, b.z - s.z) > s.radarRange) continue;
        const p = place(b.x, b.z);
        const color = b.team === 0 ? '#39ff6b' : '#ff4433';
        ctx.fillStyle = color + '22';
        ctx.fillRect(p.x - 3, p.y - 3, 6, 6);
        ctx.strokeStyle = color + 'cc';
        ctx.lineWidth = 1.5;
        ctx.strokeRect(p.x - 3, p.y - 3, 6, 6);
      }

      // TDM allies: live green triangles, distinct from the player marker.
      for (const a of s.allies) {
        const p = place(a.x, a.z);
        const heading = radarDirectionYaw(a.heading, viewHeading);
        const turret = radarDirectionYaw(a.heading + a.turretYaw, viewHeading);
        triangle(p.x, p.y, heading, a.super ? 6 : 4.5, '#39ff6b');
        ctx.strokeStyle = '#39ff6bcc';
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(p.x + Math.sin(turret) * 8, p.y - Math.cos(turret) * 8);
        ctx.stroke();
      }

      // Enemy tanks: LIVE hull heading, not the stale awareness snapshot.
      if (s.known) {
        for (const [id, k] of s.known) {
          const p = place(k.x, k.z);
          const age = s.tick - k.tick;
          const fade = k.source === 'gunfire' || k.source === 'ping' ? Math.max(0, 1 - age / 180) : 1;
          const alpha = Math.floor(fade * 255);
          const isSuper = s.superIds.has(id);
          const color = enemyColor(id, alpha, isSuper);
          const heading = s.tankHeadings.get(id) ?? k.heading;
          const turretYaw = s.tankTurrets.get(id) ?? k.turretYaw ?? 0;
          triangle(p.x, p.y, radarDirectionYaw(heading, viewHeading), isSuper ? 6 : 4.5, color);
          // turret heading tick: the gun points at hull heading + turret yaw
          const gunAngle = radarDirectionYaw(heading + turretYaw, viewHeading);
          ctx.strokeStyle = color;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p.x + Math.sin(gunAngle) * 8, p.y - Math.cos(gunAngle) * 8);
          ctx.stroke();
        }
      }

      // Scanner markers: map scanner and the player's deployed beacons.
      ctx.fillStyle = '#35e0ff';
      for (const sc of s.scanners) {
        const p = place(sc.x, sc.z);
        ctx.beginPath();
        ctx.moveTo(p.x, p.y - 4);
        ctx.lineTo(p.x + 4, p.y);
        ctx.lineTo(p.x, p.y + 4);
        ctx.lineTo(p.x - 4, p.y);
        ctx.closePath();
        ctx.fill();
      }
      if (s.scanPulses.length) {
        ctx.save();
        ctx.beginPath();
        ctx.arc(cx, cy, RADAR_R, 0, Math.PI * 2);
        ctx.clip();
        ctx.lineWidth = 1.5;
        for (const pulse of s.scanPulses) {
          const p = place(pulse.x, pulse.z);
          const progress = Math.max(0, Math.min(1, pulse.progress));
          ctx.strokeStyle = `rgba(53,224,255,${(1 - progress).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, 4 + progress * 22, 0, Math.PI * 2);
          ctx.stroke();
        }
        ctx.restore();
      }

      // Own mines: small squares so they never read as tank contacts.
      for (const m of s.mineBlips) {
        const p = place(m.x, m.z);
        ctx.fillStyle = m.armed ? hud : hud + '55';
        ctx.fillRect(p.x - 1.5, p.y - 1.5, 3, 3);
      }

      // Own caltrop fields: hollow amber squares, distinct from mines.
      for (const c of s.caltropBlips) {
        const p = place(c.x, c.z);
        ctx.strokeStyle = '#ffb84d';
        ctx.strokeRect(p.x - 2, p.y - 2, 4, 4);
      }

      // Own shield walls: a short radar line between the emitter posts.
      ctx.strokeStyle = hud + 'bb';
      ctx.lineWidth = 1.5;
      for (const line of s.shieldLines) {
        const a = place(line.ax, line.az);
        const b = place(line.bx, line.bz);
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }

      // Missiles: orange arrows; player-targeted locks pulse larger.
      for (const m of s.missiles) {
        const p = place(m.x, m.z);
        const pulse = (m.targeted ? 5 + Math.sin(s.tick * 0.4) * 1.5 : 3.5) * m.scale;
        triangle(p.x, p.y, radarDirectionYaw(m.heading, viewHeading), pulse, m.targeted ? '#ff4433' : '#ffaa33');
      }

      // Bomber: actual position + actual flight heading (not a fixed top tick).
      if (s.bomber && s.bomberBlip) {
        const p = place(s.bomber.x, s.bomber.z);
        triangle(p.x, p.y, radarDirectionYaw(s.bomber.heading, viewHeading), 6, hud);
      }
    } else {
      ctx.fillStyle = hud + '66';
      for (let i = 0; i < 60; i++) {
        const a = Math.random() * Math.PI * 2;
        const r = Math.random() * RADAR_R;
        ctx.fillRect(cx + Math.sin(a) * r, cy - Math.cos(a) * r, 1.5, 1.5);
      }
    }

    // incoming-damage bearing: red arrow + rim arc, strong for most of its life
    if (s.threatBearing) {
      const a = s.threatBearing.angle;
      const r = RADAR_R - 5;
      const px = cx + Math.sin(a) * r;
      const py = cy - Math.cos(a) * r;
      const progress = Math.max(0, Math.min(1, s.threatBearing.progress));
      const alpha = progress < 0.55 ? 1 : Math.max(0, (1 - progress) / 0.45);
      const size = 10 + Math.sin(s.now / 110) * 2;
      // amber warning: reads against the red P1 HUD rim as well as amber/cyan/BW
      ctx.strokeStyle = `rgba(0,0,0,${(alpha * 0.7).toFixed(3)})`;
      ctx.lineWidth = 9;
      ctx.beginPath();
      ctx.arc(cx, cy, r, a - 0.4, a + 0.4);
      ctx.stroke();
      ctx.strokeStyle = `rgba(255,204,0,${alpha.toFixed(3)})`;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(cx, cy, r, a - 0.4, a + 0.4);
      ctx.stroke();
      triangle(px, py, a, size, `rgba(255,204,0,${alpha.toFixed(3)})`);
    }

    // View-aligned scope: hull arrow rotates relative to the camera/turret.
    triangle(cx, cy, radarDirectionYaw(s.heading, viewHeading), 6, P.worldCss);
    const turretTick = radarPointer(0, 11);
    ctx.strokeStyle = hud;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + turretTick.x, cy + turretTick.y);
    ctx.stroke();

    // score / lives / clock (TDM shows team scores)
    ctx.font = '13px monospace';
    ctx.textAlign = 'left';
    if (s.mode === 'tdm') {
      ctx.fillStyle = '#39ff6b';
      ctx.fillText(`GREEN ${String(s.teamScores[0]).padStart(3, '0')}`, 12, 32);
      ctx.fillStyle = '#ff4433';
      ctx.fillText(`RED ${String(s.teamScores[1]).padStart(3, '0')}`, 12, 52);
    } else {
      ctx.fillStyle = hud;
      ctx.fillText(`SCORE ${String(s.score).padStart(6, '0')}`, 12, 32);
      ctx.fillText(`LIVES ${s.lives}`, 12, 52);
    }
    const mm = Math.floor(s.secondsLeft / 60);
    const ss = Math.floor(s.secondsLeft % 60);
    ctx.textAlign = 'right';
    ctx.fillStyle = hud;
    ctx.fillText(`T-${String(mm).padStart(2, '0')}:${String(ss).padStart(2, '0')}`, cx - RADAR_R - 14, 32);
    ctx.font = '10px monospace';
    ctx.fillStyle = hud + '99';
    ctx.fillText(`RADAR ${Math.round(s.radarRange)}M`, cx - RADAR_R - 14, 48);
    ctx.textAlign = 'left';

    // TDM capture progress, under the radar
    const activeCaptures = s.mode === 'tdm'
      ? s.captures.filter((cap) => cap.progress > 0 || cap.attackers > 0)
      : [];
    if (activeCaptures.length) {
      ctx.font = 'bold 11px monospace';
      ctx.textAlign = 'center';
      let capY = CAPTURE_TOP;
      for (const cap of activeCaptures) {
        const own = cap.baseTeam === 0;
        const contested = cap.attackers > 0 && cap.defenders > 0;
        const color = contested ? '#ffaa33' : own ? '#ff4433' : '#39ff6b';
        const label = own
          ? contested ? 'BASE CONTESTED' : 'BASE UNDER ATTACK'
          : contested ? 'ENEMY BASE CONTESTED' : 'ENEMY BASE';
        ctx.fillStyle = color;
        ctx.fillText(`${label} · STAGE ${Math.min(cap.stage + 1, 3)}/3 · ${Math.round(cap.progress * 100)}%`, w / 2, capY);
        ctx.fillStyle = color + '33';
        ctx.fillRect(w / 2 - 120, capY + 5, 240, 5);
        ctx.fillStyle = color;
        ctx.fillRect(w / 2 - 120, capY + 5, 240 * cap.progress, 5);
        capY += 24;
      }
      ctx.textAlign = 'left';
    }
    // Transient alerts sit below the capture stack (or just below the radar
    // when no capture is running) so they never share its rows.
    const alertTop = `${CAPTURE_TOP + activeCaptures.length * 24 + 8}px`;
    if (alerts.style.top !== alertTop) alerts.style.top = alertTop;

    // reticle + reload + elevation
    if (s.alive && !s.bomberRun) {
      const rx = w / 2;
      const ry = h / 2;
      ctx.strokeStyle = P.worldCss + 'cc';
      ctx.beginPath();
      ctx.moveTo(rx - 10, ry); ctx.lineTo(rx - 4, ry);
      ctx.moveTo(rx + 4, ry); ctx.lineTo(rx + 10, ry);
      ctx.moveTo(rx, ry - 10); ctx.lineTo(rx, ry - 4);
      ctx.moveTo(rx, ry + 4); ctx.lineTo(rx, ry + 10);
      ctx.stroke();
      ctx.strokeStyle = hud + 'aa';
      ctx.beginPath();
      ctx.arc(rx, ry, 15, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * s.cooldownFrac);
      ctx.stroke();
      const ey = ry - s.elevation * 40;
      ctx.strokeStyle = P.worldCss + '88';
      ctx.beginPath();
      ctx.moveTo(rx - 6, ey); ctx.lineTo(rx + 6, ey);
      ctx.stroke();
    }

    // Deathcam label remains visible through wreck and killer focus.
    if (s.deathcam) {
      const deathY = Math.max(120, h * 0.24);
      ctx.font = 'bold 16px monospace';
      ctx.textAlign = 'center';
      const width = ctx.measureText(s.deathcam).width;
      ctx.fillStyle = hud + '20';
      ctx.fillRect(w / 2 - width / 2 - 16, deathY - 22, width + 32, 32);
      ctx.fillStyle = hud;
      ctx.fillText(s.deathcam, w / 2, deathY);
      ctx.textAlign = 'left';
    }

    // Bomber run: the player is in the aircraft, not the tank.
    if (s.bomberRun) {
      ctx.font = 'bold 18px monospace';
      ctx.textAlign = 'center';
      ctx.fillStyle = '#ffaa33';
      ctx.fillText('BOMBER RUN', w / 2, h * 0.28);
      ctx.font = '11px monospace';
      ctx.fillStyle = hud + 'cc';
      ctx.fillText('W/S THROTTLE · A/D STEER · C CAMERA · SPACE BOMB', w / 2, h * 0.28 + 20);
      ctx.textAlign = 'left';
    }

    // Persistent missile-lock warning: driven by live missiles, never fades.
    if (s.alive && s.missileLocks > 0) {
      const lockY = h * 0.82;
      const alpha = missileLockPulse(s.now);
      const text = missileLockLabel(s.missileLocks);
      ctx.font = 'bold 16px monospace';
      ctx.textAlign = 'center';
      const width = ctx.measureText(text).width;
      ctx.fillStyle = hud + Math.floor(alpha * 32).toString(16).padStart(2, '0');
      ctx.fillRect(w / 2 - width / 2 - 16, lockY - 22, width + 32, 32);
      ctx.strokeStyle = hud + Math.floor(alpha * 220).toString(16).padStart(2, '0');
      ctx.lineWidth = 1.5;
      ctx.strokeRect(w / 2 - width / 2 - 16, lockY - 22, width + 32, 32);
      ctx.fillStyle = hud + Math.floor(alpha * 255).toString(16).padStart(2, '0');
      ctx.fillText(text, w / 2, lockY);
      ctx.textAlign = 'left';
    }

    // Spectator controls sit below the action, clear of the centered tank.
    const spectatorY = h * 0.68;
    const spectatorLabelText = (text: string) => {
      ctx.font = 'bold 13px monospace';
      ctx.textAlign = 'center';
      const width = ctx.measureText(text).width;
      ctx.fillStyle = hud + '18';
      ctx.fillRect(w / 2 - width / 2 - 12, spectatorY - 19, width + 24, 28);
      ctx.fillStyle = hud;
      ctx.fillText(text, w / 2, spectatorY);
      ctx.textAlign = 'left';
    };
    if (s.spectator) {
      spectatorLabelText(
        s.respawnReady
          ? `SPECTATING ${s.spectator.label} · ←/→ CYCLE · PRESS SPACE TO RESPAWN`
          : `SPECTATING ${s.spectator.label} · ←/→ CYCLE · RESPAWN ${Math.ceil(s.spectator.secondsLeft)}s`,
      );
    } else if (s.respawnReady) {
      spectatorLabelText('PRESS SPACE TO RESPAWN');
    }

    // self-destruct countdown: centered above the status readout
    if (s.alive && s.selfDestructSeconds !== null) {
      ctx.font = 'bold 16px monospace';
      ctx.textAlign = 'center';
      ctx.fillStyle = hud;
      ctx.fillText(`SELF-DESTRUCT ${Math.ceil(s.selfDestructSeconds)}s`, w / 2, h - 96);
      ctx.textAlign = 'left';
    }

    // subsystem HP bars
    const rows: [string, number][] = [
      ['HULL', s.status.hull], ['CORE', s.status.core],
      ['DRIVE', s.status.drive], ['WEAPON', s.status.weapon],
    ];
    const barX = 50;
    const barW = 78;
    ctx.font = '10px monospace';
    rows.forEach(([label, frac], i) => {
      const y = h - 78 + i * 14;
      ctx.fillStyle = hud + 'cc';
      ctx.fillText(label, 12, y + 4);
      ctx.fillStyle = hud + '22';
      ctx.fillRect(barX, y - 3, barW, 7);
      ctx.fillStyle = frac < 0.35 ? hud : P.worldCss;
      ctx.fillRect(barX, y - 3, barW * frac, 7);
      ctx.strokeStyle = hud + '77';
      ctx.strokeRect(barX + 0.5, y - 2.5, barW - 1, 6);
      ctx.fillStyle = hud + 'cc';
      ctx.fillText(`${Math.round(frac * 100)}%`, barX + barW + 7, y + 4);
    });

    // kill-streak rewards, bottom-right above the ability readout
    ctx.font = 'bold 11px monospace';
    ctx.textAlign = 'right';
    ctx.fillStyle = hud + 'cc';
    ctx.fillText(`STREAK ${s.streak}`, w - 12, h - 108);
    const tokens: string[] = [];
    if (s.powerups.missile) tokens.push('1 MISSILE');
    if (s.powerups.supertank) tokens.push('2 SUPERTANK');
    if (s.powerups.bomber) tokens.push('3 BOMBER');
    if (tokens.length) {
      ctx.fillStyle = '#ffaa33';
      ctx.fillText(tokens.join(' · '), w - 12, h - 94);
    }
    ctx.textAlign = 'left';

    // grounded ability charges, bottom-right above the killfeed
    if (s.ability) {
      const ready = s.ability.charges > 0 && s.ability.cooldownFrac >= 1;
      ctx.font = 'bold 11px monospace';
      ctx.textAlign = 'right';
      ctx.fillStyle = ready ? hud : hud + '77';
      const suffix = s.ability.charges <= 0
        ? ' · EMPTY'
        : s.ability.cooldownFrac < 1
          ? ' · RECHARGING'
          : ' · [E]';
      ctx.fillText(`${s.ability.code} ×${s.ability.charges}${suffix}`, w - 12, h - 80);
      ctx.textAlign = 'left';
    }

    // repair pad indicator
    if (s.repairing) {
      ctx.font = 'bold 11px monospace';
      ctx.textAlign = 'center';
      ctx.fillStyle = '#39ff6b';
      ctx.fillText('REPAIR AREA', w / 2, h - 64);
      ctx.textAlign = 'left';
    }

    // killfeed: top right, clear of the bottom-right streak/ability readouts
    ctx.font = '11px monospace';
    ctx.textAlign = 'right';
    s.killfeed.slice(-4).forEach((k, i) => {
      const age = s.now - k.born;
      const a = Math.max(0, 1 - age / 6000);
      ctx.fillStyle = hud + Math.floor(a * 220).toString(16).padStart(2, '0');
      ctx.fillText(k.text, w - 12, KILLFEED_TOP + i * 14);
    });
    ctx.textAlign = 'left';

    // directional hit flash: red edge arc + inward chevrons, strong for most
    // of its life so a single hit is readable without staring at the radar
    if (s.hitFlash && s.now - s.hitFlash.born < HIT_FLASH_MS) {
      const age = s.now - s.hitFlash.born;
      const progress = age / HIT_FLASH_MS;
      const alpha = progress < 0.55 ? 1 : Math.max(0, (1 - progress) / 0.45);
      const a = s.hitFlash.angle;
      const col = `rgba(255,68,51,${alpha.toFixed(3)})`;
      const R = Math.min(w, h) / 2 - 34;
      const px = w / 2 + Math.sin(a) * R;
      const py = h / 2 - Math.cos(a) * R;
      ctx.strokeStyle = `rgba(0,0,0,${(alpha * 0.8).toFixed(3)})`;
      ctx.lineWidth = 13;
      ctx.beginPath();
      ctx.arc(w / 2, h / 2, R - 10, a - 0.26, a + 0.26);
      ctx.stroke();
      ctx.strokeStyle = col;
      ctx.lineWidth = 7;
      ctx.beginPath();
      ctx.arc(w / 2, h / 2, R - 10, a - 0.26, a + 0.26);
      ctx.stroke();
      triangle(px, py, a + Math.PI, 18, col);
      triangle(px - Math.sin(a) * 18, py + Math.cos(a) * 18, a + Math.PI, 11, col);
    }
  }

  return { canvas, draw, alert };
}
