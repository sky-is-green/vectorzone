/**
 * HUD (RADAR.md §4): red-tinted top band with heading-up radar, score/lives/
 * clock, reticle/reload/elevation, status blocks, killfeed, hit direction.
 * Canvas 2D — light, crisp, no extra three.js scene.
 */
import type { Known, MatchRules } from '@vectorzone/sim';
import type { Palette } from './palette';
import { projectRadar, radarDirectionYaw, radarPointer, radarViewHeading } from './radar';

export interface HudMissile {
  id: number;
  x: number;
  z: number;
  heading: number;
  targeted: boolean;
  scale: number;
  mode: 'cruise' | 'attack';
  owner?: number;
  owned: boolean;
}

export interface HudState {
  tick: number;
  heading: number;
  turretYaw: number;
  x: number;
  z: number;
  radarRange: number;
  known: Map<number, Known> | undefined;
  contactColors: Map<number, number>;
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
  stormSeconds: number;
  hazard: 'storm' | 'volcano' | 'calm';
  score: number;
  lives: number;
  mode: 'ffa' | 'tdm' | 'coop';
  rules: MatchRules;
  wave: number;
  waveState: 'preparing' | 'active' | 'cleared';
  team: number;
  teamScores: [number, number];
  allies: { id: number; x: number; z: number; heading: number; turretYaw: number; super: boolean }[];
  bases: { team: number; x: number; z: number; radius: number }[];
  captures: { baseTeam: number; stage: number; progress: number; attackers: number; defenders: number }[];
  /** Last squad order issued by this player's team (TDM). */
  squadOrder: 'follow' | 'capture' | 'defend' | null;
  repairing: boolean;
  cooldownFrac: number;
  secondsLeft: number;
  palette: Palette;
  alive: boolean;
  status: { hull: number; core: number; drive: number; weapon: number };
  killfeed: { text: string; born: number }[];
  threatBearing: { angle: number; progress: number } | null;
  elevation: number;
  /** Free director camera: hide player-tank-only HUD elements. */
  directorFree: boolean;
  /** Projected first-impact point in normalized viewport coords, if on-screen. */
  aim: { x: number; y: number; distance: number; hit: boolean; moon: boolean } | null;
  selfDestructSeconds: number | null;
  spectator: { label: string; secondsLeft: number } | null;
  deathcam: string | null;
  respawnReady: boolean;
  ability: { code: string; charges: number | null; cooldownFrac: number; cooldownSeconds: number } | null;
  mineBlips: { x: number; z: number; armed: boolean }[];
  caltropBlips: { x: number; z: number }[];
  shieldLines: { ax: number; az: number; bx: number; bz: number }[];
  streak: number;
  powerups: { missile: boolean; supertank: boolean; bomber: boolean; artillery: boolean };
  artilleryAim: boolean;
  /** Player is currently piloting a supertank with missile point defense. */
  pointDefense: boolean;
  bomberRun: boolean;
  bomberSecondsLeft: number | null;
  now: number;
  mobile: boolean;
}

const RADAR_R = 58;
const RADAR_TOP = 12;
const CAPTURE_TOP = RADAR_TOP + RADAR_R * 2 + 18;
const KILLFEED_TOP = 62;
const ENEMY_REDS = [0xff4433, 0xff2d2d, 0xd32f2f, 0xc62828, 0xb71c1c];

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

/** Supertank point defense is announced whenever a missile still has a lock. */
export function pointDefenseWarning(pointDefense: boolean, missileLocks: number): boolean {
  return pointDefense && missileLocks > 0;
}

export function createHud(): {
  canvas: HTMLCanvasElement;
  selfDestructButton: HTMLButtonElement;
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

  const selfDestructButton = document.createElement('button');
  selfDestructButton.id = 'self-destruct';
  selfDestructButton.type = 'button';
  selfDestructButton.textContent = 'SELF-DESTRUCT [B]';
  document.body.append(selfDestructButton);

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
    const viewHeading = s.directorFree ? 0 : radarViewHeading(s.heading, s.turretYaw);

    if (s.artilleryAim) {
      ctx.font = 'bold 18px monospace';
      ctx.textAlign = 'center';
      ctx.fillStyle = '#ffaa33';
      ctx.shadowColor = '#ffaa33';
      ctx.shadowBlur = 12;
      ctx.fillText('ARTILLERY BOMBARD', w / 2, 40);
      ctx.font = 'bold 11px monospace';
      ctx.fillText('MOVE CURSOR · CLICK TO FIRE 4 SHELLS · ESC TO CANCEL', w / 2, 60);
      ctx.shadowBlur = 0;
      ctx.textAlign = 'left';
    }

    const cx = w / 2;
    const cy = RADAR_TOP + RADAR_R;
    // Opaque radar backing: contacts and range text must stay readable over
    // bright scenery, explosions and the post-processing bloom.
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, RADAR_R + 1, 0, Math.PI * 2);
    ctx.fillStyle = '#000';
    ctx.fill();
    ctx.restore();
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

    const teamColor = s.team === 0 ? '#39ff6b' : '#ff4433';
    const foeColor = s.team === 0 ? '#ff4433' : '#39ff6b';
    if (!s.storm) {
      // TDM bases: relative to the local team.
      for (const b of s.bases) {
        if (Math.hypot(b.x - s.x, b.z - s.z) > s.radarRange) continue;
        const p = place(b.x, b.z);
        const color = b.team === s.team ? teamColor : foeColor;
        ctx.fillStyle = color + '22';
        ctx.fillRect(p.x - 4, p.y - 4, 8, 8);
        ctx.strokeStyle = color + 'cc';
        ctx.lineWidth = 2;
        ctx.strokeRect(p.x - 4, p.y - 4, 8, 8);
      }

      // TDM allies: live green triangles, distinct from the player marker.
      for (const a of s.allies) {
        const p = place(a.x, a.z);
        const heading = radarDirectionYaw(a.heading, viewHeading);
        const turret = radarDirectionYaw(a.heading + a.turretYaw, viewHeading);
        triangle(p.x, p.y, heading, a.super ? 8.5 : 6, teamColor);
        ctx.strokeStyle = teamColor + 'cc';
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(p.x + Math.sin(turret) * 11, p.y - Math.cos(turret) * 11);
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
          const custom = s.contactColors.get(id);
          const color = custom !== undefined
            ? `#${custom.toString(16).padStart(6, '0')}${alpha.toString(16).padStart(2, '0')}`
            : enemyColor(id, alpha, isSuper);
          const heading = s.tankHeadings.get(id) ?? k.heading;
          const turretYaw = s.tankTurrets.get(id) ?? k.turretYaw ?? 0;
          triangle(p.x, p.y, radarDirectionYaw(heading, viewHeading), isSuper ? 8.5 : 6, color);
          // turret heading tick: the gun points at hull heading + turret yaw
          const gunAngle = radarDirectionYaw(heading + turretYaw, viewHeading);
          ctx.strokeStyle = color;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p.x + Math.sin(gunAngle) * 11, p.y - Math.cos(gunAngle) * 11);
          ctx.stroke();
        }
      }

      // Scanner markers: map scanner and the player's deployed beacons.
      ctx.fillStyle = '#35e0ff';
      for (const sc of s.scanners) {
        const p = place(sc.x, sc.z);
        ctx.beginPath();
        ctx.moveTo(p.x, p.y - 6);
        ctx.lineTo(p.x + 6, p.y);
        ctx.lineTo(p.x, p.y + 6);
        ctx.lineTo(p.x - 6, p.y);
        ctx.closePath();
        ctx.fill();
      }
      if (s.scanPulses.length) {
        ctx.save();
        ctx.beginPath();
        ctx.arc(cx, cy, RADAR_R, 0, Math.PI * 2);
        ctx.clip();
        ctx.lineWidth = 2;
        for (const pulse of s.scanPulses) {
          const p = place(pulse.x, pulse.z);
          const progress = Math.max(0, Math.min(1, pulse.progress));
          ctx.strokeStyle = `rgba(53,224,255,${(1 - progress).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, 5 + progress * 26, 0, Math.PI * 2);
          ctx.stroke();
        }
        ctx.restore();
      }

      // Own mines: small squares so they never read as tank contacts.
      if (!s.directorFree) {
        for (const m of s.mineBlips) {
          const p = place(m.x, m.z);
          ctx.fillStyle = m.armed ? P.worldCss : P.worldCss + '55';
          ctx.fillRect(p.x - 2.5, p.y - 2.5, 5, 5);
        }

        // Own caltrop fields: hollow green squares, distinct from filled mines.
        for (const c of s.caltropBlips) {
          const p = place(c.x, c.z);
          ctx.strokeStyle = P.worldCss + 'cc';
          ctx.strokeRect(p.x - 3, p.y - 3, 6, 6);
        }

        // Own shield walls: a short radar line between the emitter posts.
        ctx.strokeStyle = P.worldCss + 'bb';
        ctx.lineWidth = 1.5;
        for (const line of s.shieldLines) {
          const a = place(line.ax, line.az);
          const b = place(line.bx, line.bz);
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }

      // Missiles: enemy red, player-owned green; targeted locks pulse larger.
      for (const m of s.missiles) {
        const p = place(m.x, m.z);
        const pulse = (m.targeted ? 7 + Math.sin(s.tick * 0.4) * 2 : 5) * m.scale;
        const color = m.owned ? P.worldCss : '#ff4433';
        triangle(p.x, p.y, radarDirectionYaw(m.heading, viewHeading), pulse, color);
      }

      // Bomber: actual position + actual flight heading (not a fixed top tick).
      if (s.bomber && s.bomberBlip) {
        const p = place(s.bomber.x, s.bomber.z);
        triangle(p.x, p.y, radarDirectionYaw(s.bomber.heading, viewHeading), 8, s.bomberRun ? P.worldCss : '#ff4433');
      }
    } else {
      ctx.fillStyle = hud + '99';
      for (let i = 0; i < 130; i++) {
        const a = Math.random() * Math.PI * 2;
        const r = Math.random() * RADAR_R;
        ctx.fillRect(cx + Math.sin(a) * r, cy - Math.cos(a) * r, 2.2, 2.2);
      }
      // rolling interference bands make the scramble read at a glance
      ctx.strokeStyle = hud + '44';
      ctx.lineWidth = 1.5;
      for (let i = 0; i < 5; i++) {
        const gy = cy - RADAR_R + Math.random() * RADAR_R * 2;
        const half = Math.sqrt(Math.max(0, RADAR_R * RADAR_R - (gy - cy) ** 2));
        ctx.beginPath();
        ctx.moveTo(cx - half, gy);
        ctx.lineTo(cx + half, gy);
        ctx.stroke();
      }
    }

    // Ion-storm banner stays on screen and flashes for the full 30 seconds.
    if (s.storm) {
      const flash = Math.floor(s.now / 280) % 2 === 0;
      ctx.font = 'bold 15px monospace';
      ctx.textAlign = 'center';
      ctx.fillStyle = flash ? '#ff4433' : '#ffaa33';
      ctx.fillText('ION STORM — ELECTRONICS SCRAMBLED', w / 2, 192);
      ctx.font = '10px monospace';
      ctx.fillStyle = hud + 'cc';
      ctx.fillText(
        `RADAR + AIM OFFLINE · ${Math.max(0, Math.ceil(s.stormSeconds))}s`,
        w / 2,
        208,
      );
      ctx.textAlign = 'left';
    }

    // incoming-damage bearing: points at the shooter, not the impact
    if (s.threatBearing) {
      const a = s.threatBearing.angle;
      const r = RADAR_R - 5;
      const px = cx + Math.sin(a) * r;
      const py = cy - Math.cos(a) * r;
      const progress = Math.max(0, Math.min(1, s.threatBearing.progress));
      const alpha = progress < 0.55 ? 1 : Math.max(0, (1 - progress) / 0.45);
      const size = 11 + Math.sin(s.now / 110) * 2;
      // One mark only: an amber arrow with a dark backing for contrast against
      // the red P1 rim. The shooter contact itself is drawn separately.
      triangle(px, py, a, size + 4, `rgba(0,0,0,${(alpha * 0.75).toFixed(3)})`);
      triangle(px, py, a, size, `rgba(255,204,0,${alpha.toFixed(3)})`);
    }

    // View-aligned scope: hull arrow rotates relative to the camera/turret.
    triangle(cx, cy, radarDirectionYaw(s.heading, viewHeading), 8, P.worldCss);
    const turretTick = radarPointer(0, 14);
    ctx.strokeStyle = P.worldCss;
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
    } else if (s.mode === 'coop') {
      ctx.fillStyle = hud;
      ctx.fillText(`SCORE ${String(s.score).padStart(6, '0')}`, 12, 32);
      ctx.fillText(`LIVES ${s.rules.lives === 0 ? '∞' : s.lives}`, 12, 52);
      ctx.fillText(`WAVE ${Math.max(1, s.wave)}${s.waveState === 'cleared' ? ' · CLEAR' : ''}`, 12, 72);
    } else {
      ctx.fillStyle = hud;
      ctx.fillText(`SCORE ${String(s.score).padStart(6, '0')}`, 12, 32);
      ctx.fillText(`LIVES ${s.rules.lives === 0 ? '∞' : s.lives}`, 12, 52);
    }
    const mm = Math.floor(s.secondsLeft / 60);
    const ss = Math.floor(s.secondsLeft % 60);
    ctx.textAlign = 'right';
    ctx.fillStyle = hud;
    ctx.fillText(`${s.rules.clockMinutes > 0 ? 'T-' : 'T+'}${String(mm).padStart(2, '0')}:${String(ss).padStart(2, '0')}`, cx - RADAR_R - 14, 32);
    ctx.font = '10px monospace';
    ctx.fillStyle = hud + '99';
    ctx.fillText(`RADAR ${Math.round(s.radarRange)}M`, cx - RADAR_R - 14, 48);
    if (s.hazard !== 'calm') {
      ctx.fillText(s.hazard === 'storm' ? 'ION RISK' : 'VOLCANIC', cx - RADAR_R - 14, 62);
    }
    if (s.mode === 'tdm' && s.squadOrder) {
      ctx.textAlign = 'left';
      ctx.fillStyle = teamColor;
      ctx.fillText(
        `SQUAD · ${s.squadOrder === 'follow' ? 'FOLLOW ME' : s.squadOrder === 'capture' ? 'CAPTURE POINT' : 'DEFEND BASE'}`,
        12,
        72,
      );
    }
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
        const own = cap.baseTeam === s.team;
        const contested = cap.attackers > 0 && cap.defenders > 0;
        const color = contested ? '#ffaa33' : own ? foeColor : teamColor;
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
    if (s.alive && !s.bomberRun && !s.directorFree && !s.storm) {
      const rx = s.aim ? Math.max(24, Math.min(w - 24, s.aim.x * w)) : w / 2;
      const ry = s.aim ? Math.max(24, Math.min(h - 54, s.aim.y * h)) : h / 2;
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

      if (s.aim) {
        const label = s.aim.moon
          ? 'MOON · 384,400 km'
          : s.aim.hit ? `${Math.round(s.aim.distance)}m` : '---';
        ctx.font = 'bold 11px monospace';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'top';
        const tw = ctx.measureText(label).width;
        let tx = rx + 20;
        if (tx + tw > w - 8) tx = rx - 20 - tw;
        ctx.fillStyle = 'rgba(0,0,0,0.6)';
        ctx.fillRect(tx - 2, ry + 14, tw + 4, 14);
        ctx.fillStyle = s.aim.moon ? P.hud : P.worldCss + 'dd';
        ctx.fillText(label, tx, ry + 15);
        ctx.textBaseline = 'alphabetic';
        ctx.textAlign = 'left';
      }

      // Small attacker chevron right at the crosshair: same bearing as the
      // radar arrow, so the player does not have to look up mid-fight.
      if (s.threatBearing) {
        const progress = Math.max(0, Math.min(1, s.threatBearing.progress));
        const alpha = progress < 0.55 ? 1 : Math.max(0, (1 - progress) / 0.45);
        const a = s.threatBearing.angle;
        const r = 27;
        const tipX = rx + Math.sin(a) * r;
        const tipY = ry - Math.cos(a) * r;
        const backX = rx + Math.sin(a) * (r - 8);
        const backY = ry - Math.cos(a) * (r - 8);
        const wingX = Math.cos(a) * 6;
        const wingY = Math.sin(a) * 6;
        ctx.strokeStyle = `rgba(0,0,0,${(alpha * 0.8).toFixed(3)})`;
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(backX + wingX, backY + wingY);
        ctx.lineTo(tipX, tipY);
        ctx.lineTo(backX - wingX, backY - wingY);
        ctx.stroke();
        ctx.strokeStyle = `rgba(255,204,0,${alpha.toFixed(3)})`;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(backX + wingX, backY + wingY);
        ctx.lineTo(tipX, tipY);
        ctx.lineTo(backX - wingX, backY - wingY);
        ctx.stroke();
      }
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
      if (s.bomberSecondsLeft !== null) {
        const left = Math.max(0, Math.ceil(s.bomberSecondsLeft));
        ctx.font = 'bold 14px monospace';
        ctx.fillStyle = left <= 5 ? '#ff4433' : '#ffcc66';
        ctx.fillText(`CONTROL ${left}s`, w / 2, h * 0.28 + 20);
      }
      ctx.font = '11px monospace';
      ctx.fillStyle = hud + 'cc';
      ctx.fillText('W/S THROTTLE · A/D STEER · C CAMERA · SPACE BOMB', w / 2, h * 0.28 + 38);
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
    // Supertank point defense stays announced for the whole lock, not just
    // the tick its tracers are in the air.
    if (s.alive && pointDefenseWarning(s.pointDefense, s.missileLocks)) {
      const alpha = 0.7 + 0.3 * (0.5 + 0.5 * Math.sin(s.now / 170));
      ctx.font = 'bold 12px monospace';
      ctx.textAlign = 'center';
      ctx.fillStyle = '#ffaa33' + Math.floor(alpha * 255).toString(16).padStart(2, '0');
      ctx.fillText('POINT DEFENSE ACTIVE', w / 2, h * 0.82 + 30);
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

    // Immobilised player self-destruct button; flashes until death.
    const showSelfDestruct = s.alive && !s.bomberRun && !s.directorFree && s.status.drive <= 0;
    if (showSelfDestruct) {
      const label = s.selfDestructSeconds !== null
        ? `SELF-DESTRUCT ${Math.ceil(s.selfDestructSeconds)}s`
        : 'SELF-DESTRUCT [B]';
      if (selfDestructButton.textContent !== label) selfDestructButton.textContent = label;
      selfDestructButton.style.display = 'block';
    } else {
      selfDestructButton.style.display = 'none';
    }

    // Armed countdown for cases where the bottom button is not showing (e.g.
    // gun-loss self-destruct, or drive somehow restored after arming).
    if (s.alive && !s.directorFree && s.selfDestructSeconds !== null && s.status.drive > 0) {
      ctx.font = 'bold 16px monospace';
      ctx.textAlign = 'center';
      ctx.fillStyle = hud;
      ctx.fillText(`SELF-DESTRUCT ${Math.ceil(s.selfDestructSeconds)}s`, w / 2, h - 96);
      ctx.textAlign = 'left';
    }

    // subsystem HP bars
    if (!s.directorFree) {
      const rows: [string, number][] = [
        ['HULL', s.status.hull], ['CORE', s.status.core],
        ['DRIVE', s.status.drive], ['WEAPON', s.status.weapon],
      ];
      const barX = 50;
      const barW = 78;
      const barTop = s.mobile ? 62 : h - 78;
      ctx.font = '10px monospace';
      rows.forEach(([label, frac], i) => {
        const y = barTop + i * 14;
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
    }

    if (!s.mobile && !s.directorFree) {
      // kill-streak rewards, bottom-right above the ability readout
      ctx.font = 'bold 11px monospace';
      ctx.textAlign = 'right';
      ctx.fillStyle = hud + 'cc';
      ctx.fillText(`STREAK ${s.streak}`, w - 12, h - 108);
      const tokens: string[] = [];
      if (s.powerups.missile) tokens.push('1 MISSILE');
      if (s.powerups.supertank) tokens.push('2 SUPERTANK');
      if (s.powerups.bomber) tokens.push('3 BOMBER');
      if (s.powerups.artillery) tokens.push('4 ARTILLERY');
      if (tokens.length) {
        ctx.fillStyle = '#ffaa33';
        ctx.fillText(tokens.join(' · '), w - 12, h - 94);
      }
      ctx.textAlign = 'left';

      // grounded ability charges / cooldown, bottom-right above the killfeed
      if (s.ability) {
        const limited = s.ability.charges !== null;
        const charges = s.ability.charges ?? 0;
        const ready = s.ability.cooldownFrac >= 1 && (!limited || charges > 0);
        ctx.font = 'bold 11px monospace';
        ctx.textAlign = 'right';
        ctx.fillStyle = ready ? hud : hud + '77';
        const suffix = limited && charges <= 0
          ? ' · EMPTY'
          : s.ability.cooldownFrac < 1
            ? ` · ${s.ability.cooldownSeconds}s`
            : ' · [E]';
        const count = limited ? ` ×${charges}` : '';
        ctx.fillText(`${s.ability.code}${count}${suffix}`, w - 12, h - 80);
        ctx.textAlign = 'left';
      }
    }

    // repair pad indicator
    if (s.repairing && !s.directorFree) {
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

  }

  return { canvas, selfDestructButton, draw, alert };
}
