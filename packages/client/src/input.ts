/**
 * Keyboard → TankCommand (locked controls, PLAN §14.3):
 * WASD hull · arrows turret (←/→ yaw, ↑/↓ elevation) · space fire.
 * The sim only ever sees commands — AI and net produce the same shape.
 */
import { neutralCommand, type TankCommand } from '@vectorzone/sim';

/** The game camera looks along +Z, so screen-right is -X. Positive world
 * yaw therefore turns the rendered turret LEFT; left input uses +1. */
export function turretAxisFromKeys(left: boolean, right: boolean): number {
  return (left ? 1 : 0) - (right ? 1 : 0);
}

export function hullTurnAxisFromKeys(left: boolean, right: boolean): number {
  return (left ? 1 : 0) - (right ? 1 : 0);
}

/** Ease a digital key axis into and out of its target rate. */
export function accelerateAxis(current: number, target: number, dt: number, accel = 3.2, decel = 9): number {
  const rate = target === 0 || (current !== 0 && Math.sign(target) !== Math.sign(current)) ? decel : accel;
  const step = rate * Math.max(0, Math.min(dt, 0.1));
  return current + Math.max(-step, Math.min(step, target - current));
}

const HELD = new Set<string>();
let fireWasDown = false;
let deployWasDown = false;
let padFireWasDown = false;
let padDeployWasDown = false;
let firePressedQueued = false;
let deployPressedQueued = false;
let pendingPowerup: TankCommand['powerup'] | null = null;
let pendingAiOrder: TankCommand['aiOrder'] | null = null;
let selfDestructQueued = false;
const touchAxes = { throttle: 0, turn: 0, turretYaw: 0, gunPitch: 0 };
let touchFire = false;
let touchDeploy = false;
let smoothTurret = 0;
let smoothPitch = 0;
const CAPTURED = new Set([
  'KeyW', 'KeyA', 'KeyS', 'KeyD', 'KeyE',
  'ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown',
  'Space', 'Digit1', 'Digit2', 'Digit3', 'Digit4', 'KeyB', 'KeyF', 'KeyG', 'KeyH',
]);

function onDown(e: KeyboardEvent): void {
  const target = e.target as HTMLElement | null;
  if (target && (target.tagName === 'INPUT' || target.tagName === 'SELECT' || target.tagName === 'TEXTAREA')) return;
  if (CAPTURED.has(e.code)) {
    e.preventDefault();
    HELD.add(e.code);
    if (!e.repeat) {
      if (e.code === 'Space') firePressedQueued = true;
      else if (e.code === 'KeyE') deployPressedQueued = true;
      else if (e.code === 'Digit1') pendingPowerup = 'missile';
      else if (e.code === 'Digit2') pendingPowerup = 'supertank';
      else if (e.code === 'Digit3') pendingPowerup = 'bomber';
      else if (e.code === 'Digit4') pendingPowerup = 'artillery';
      else if (e.code === 'KeyB') selfDestructQueued = true;
      else if (e.code === 'KeyF') pendingAiOrder = 'follow';
      else if (e.code === 'KeyG') pendingAiOrder = 'capture';
      else if (e.code === 'KeyH') pendingAiOrder = 'defend';
    }
  }
}
function onUp(e: KeyboardEvent): void {
  HELD.delete(e.code);
}
function onBlur(): void {
  HELD.clear();
  touchAxes.throttle = 0;
  touchAxes.turn = 0;
  touchAxes.turretYaw = 0;
  touchAxes.gunPitch = 0;
  touchFire = false;
  touchDeploy = false;
}

export function setTouchAxes(axes: Partial<typeof touchAxes>): void {
  const clamp = (v: number): number => Math.max(-1, Math.min(1, v));
  if (axes.throttle !== undefined) touchAxes.throttle = clamp(axes.throttle);
  if (axes.turn !== undefined) touchAxes.turn = clamp(axes.turn);
  if (axes.turretYaw !== undefined) touchAxes.turretYaw = clamp(axes.turretYaw);
  if (axes.gunPitch !== undefined) touchAxes.gunPitch = clamp(axes.gunPitch);
}

export function setTouchButton(button: 'fire' | 'deploy', down: boolean): void {
  if (button === 'fire') {
    if (down && !touchFire) firePressedQueued = true;
    touchFire = down;
  } else {
    if (down && !touchDeploy) deployPressedQueued = true;
    touchDeploy = down;
  }
}

export function bindInput(): void {
  window.addEventListener('keydown', onDown);
  window.addEventListener('keyup', onUp);
  window.addEventListener('blur', onBlur);
}

export function requestSelfDestruct(): void {
  selfDestructQueued = true;
}

export function readCommand(dt = 1 / 60): TankCommand {
  const c = neutralCommand();
  c.throttle = (HELD.has('KeyW') ? 1 : 0) - (HELD.has('KeyS') ? 1 : 0);
  c.turn = hullTurnAxisFromKeys(HELD.has('KeyA'), HELD.has('KeyD'));
  const keyTurret = turretAxisFromKeys(HELD.has('ArrowLeft'), HELD.has('ArrowRight'));
  const keyPitch = (HELD.has('ArrowUp') ? 1 : 0) - (HELD.has('ArrowDown') ? 1 : 0);
  smoothTurret = accelerateAxis(smoothTurret, keyTurret, dt);
  smoothPitch = accelerateAxis(smoothPitch, keyPitch, dt);
  c.turretYaw = smoothTurret;
  c.gunPitch = smoothPitch;
  if (touchAxes.throttle !== 0 || touchAxes.turn !== 0 || touchAxes.turretYaw !== 0 || touchAxes.gunPitch !== 0) {
    c.throttle = touchAxes.throttle;
    c.turn = touchAxes.turn;
    c.turretYaw = touchAxes.turretYaw;
    c.gunPitch = touchAxes.gunPitch;
    smoothTurret = c.turretYaw;
    smoothPitch = c.gunPitch;
  }
  const fireDown = HELD.has('Space') || touchFire;
  if (fireDown && !fireWasDown) firePressedQueued = true;
  fireWasDown = fireDown;
  c.fire = fireDown;
  const deployDown = HELD.has('KeyE') || touchDeploy;
  if (deployDown && !deployWasDown) deployPressedQueued = true;
  deployWasDown = deployDown;
  c.deploy = deployDown;
  // gamepad: left stick drive, right stick aim, A/RT fire (M8)
  const pads = navigator.getGamepads ? navigator.getGamepads() : [];
  for (const p of pads) {
    if (!p) continue;
    const dz = (v: number) => (Math.abs(v) > 0.15 ? v : 0);
    const lx = dz(p.axes[0] ?? 0);
    const ly = dz(p.axes[1] ?? 0);
    const rx = dz(p.axes[2] ?? 0);
    const ry = dz(p.axes[3] ?? 0);
    const fire = !!p.buttons[0]?.pressed || !!p.buttons[7]?.pressed;
    const deploy = !!p.buttons[2]?.pressed; // X / Square
    if (fire && !padFireWasDown) firePressedQueued = true;
    if (deploy && !padDeployWasDown) deployPressedQueued = true;
    padFireWasDown = fire;
    padDeployWasDown = deploy;
    if (lx || ly || rx || ry || fire || deploy) {
      c.throttle = -ly;
      c.turn = -lx;
      // camera screen-right is -X: left stick left (lx<0) gives positive yaw
      c.turretYaw = -rx;
      c.gunPitch = -ry;
      smoothTurret = c.turretYaw;
      smoothPitch = c.gunPitch;
      c.fire = fire;
      c.deploy = deploy;
      break;
    }
  }
  // Latch one-shot edges until a sim tick (or network packet) consumes them.
  // Render frames can outnumber sim ticks, so clearing the edge here would
  // silently drop spawn/order/powerup presses.
  c.firePressed = firePressedQueued;
  c.deployPressed = deployPressedQueued;
  if (pendingPowerup) c.powerup = pendingPowerup;
  if (selfDestructQueued) c.selfDestruct = true;
  if (pendingAiOrder) c.aiOrder = pendingAiOrder;
  return c;
}

/** Clear latched one-shot inputs after the world/network has consumed them. */
export function consumeOneShots(cmd?: TankCommand): void {
  firePressedQueued = false;
  deployPressedQueued = false;
  pendingPowerup = null;
  pendingAiOrder = null;
  selfDestructQueued = false;
  if (!cmd) return;
  cmd.firePressed = false;
  cmd.deployPressed = false;
  cmd.powerup = undefined;
  cmd.selfDestruct = false;
  cmd.aiOrder = undefined;
}
