/**
 * Snowfall drawn on a canvas. What makes it read as snow rather than dots:
 * most flakes are far away (tiny, faint, slow) and a few are near (larger,
 * softer, faster), each flutters on its own rhythm, a shared breeze drifts
 * them all together, and some are six-armed crystals that slowly turn. Behind
 * them hang a few still snowflakes and sparkles that brighten and fade.
 */
interface Flake {
  x: number;
  y: number;
  /** 0 is the far distance, 1 is right in front of the reader. */
  depth: number;
  radius: number;
  alpha: number;
  speed: number;
  phase: number;
  flutter: number;
  crystal: boolean;
  spin: number;
}

/** A still snowflake or sparkle. Placed by fraction so it survives a resize. */
interface Ornament {
  fx: number;
  fy: number;
  radius: number;
  alpha: number;
  phase: number;
  pace: number;
  tilt: number;
  sparkle: boolean;
}

/** One flake per this many square pixels, within the limits below. */
const AREA_PER_FLAKE = 2900;
const MIN_FLAKES = 100;
const MAX_FLAKES = 480;
const AREA_PER_ORNAMENT = 28000;
const MIN_ORNAMENTS = 14;
const MAX_ORNAMENTS = 48;
const CRYSTAL_SHARE = 0.09;
const MARGIN = 16;
const SPRITE = 64;

const between = (min: number, max: number) => min + Math.random() * (max - min);

function createFlake(width: number, height: number): Flake {
  const crystal = Math.random() < CRYSTAL_SHARE;
  // Cubing the random value crowds the flakes towards the distance.
  const depth = crystal ? between(0.45, 0.8) : Math.random() ** 3;
  return {
    x: between(0, width),
    y: between(-MARGIN, height),
    depth,
    radius: crystal ? between(4, 9) : 0.9 + depth * 3,
    alpha: crystal ? between(0.5, 0.8) : between(0.5, 0.8) + depth * 0.2,
    speed: 14 + depth * 48 + between(0, 8),
    phase: between(0, Math.PI * 2),
    flutter: between(0.4, 1.1),
    crystal,
    spin: between(-0.35, 0.35),
  };
}

function createOrnament(): Ornament {
  const sparkle = Math.random() < 0.5;
  return {
    fx: Math.random(),
    fy: Math.random(),
    radius: sparkle ? between(3, 7) : between(7, 14),
    alpha: sparkle ? between(0.5, 0.9) : between(0.3, 0.5),
    phase: between(0, Math.PI * 2),
    pace: between(0.5, 1.2),
    tilt: between(0, Math.PI / 3),
    sparkle,
  };
}

function createSprite(draw: (ctx: CanvasRenderingContext2D) => void) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = SPRITE;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.translate(SPRITE / 2, SPRITE / 2);
    draw(ctx);
  }
  return canvas;
}

/** A round flake with a solid heart and a soft edge. */
const createSoftSprite = (rgb: string) =>
  createSprite((ctx) => {
    const half = SPRITE / 2;
    const glow = ctx.createRadialGradient(0, 0, 0, 0, 0, half);
    glow.addColorStop(0, `rgba(${rgb}, 1)`);
    glow.addColorStop(0.45, `rgba(${rgb}, 0.85)`);
    glow.addColorStop(1, `rgba(${rgb}, 0)`);
    ctx.fillStyle = glow;
    ctx.fillRect(-half, -half, SPRITE, SPRITE);
  });

const createCrystalSprite = (rgb: string) =>
  createSprite((ctx) => {
    ctx.strokeStyle = `rgb(${rgb})`;
    ctx.lineWidth = 4;
    ctx.lineCap = "round";
    for (let arm = 0; arm < 6; arm++) {
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(0, -28);
      ctx.moveTo(-7, -25);
      ctx.lineTo(0, -18);
      ctx.lineTo(7, -25);
      ctx.moveTo(-5, -15);
      ctx.lineTo(0, -10);
      ctx.lineTo(5, -15);
      ctx.stroke();
      ctx.rotate(Math.PI / 3);
    }
  });

/** A four-pointed star with pinched sides. */
const createSparkleSprite = (rgb: string) =>
  createSprite((ctx) => {
    ctx.fillStyle = `rgb(${rgb})`;
    ctx.beginPath();
    ctx.moveTo(0, -30);
    ctx.quadraticCurveTo(3, -3, 30, 0);
    ctx.quadraticCurveTo(3, 3, 0, 30);
    ctx.quadraticCurveTo(-3, 3, -30, 0);
    ctx.quadraticCurveTo(-3, -3, 0, -30);
    ctx.fill();
  });

/** Starts the snow on `canvas`. `rgb` is "r, g, b". */
export function startSnowfall(canvas: HTMLCanvasElement, rgb: string) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return { setColor: () => {}, stop: () => {} };

  let soft = createSoftSprite(rgb);
  let crystal = createCrystalSprite(rgb);
  let sparkle = createSparkleSprite(rgb);
  const flakes: Flake[] = [];
  const ornaments: Ornament[] = [];
  let width = 0;
  let height = 0;
  let frame = 0;
  let last = performance.now();

  function resize() {
    if (!ctx) return;
    // Sharper than 2x is invisible on flakes this small and costs battery.
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

    // Add or drop flakes rather than starting over, so a phone's address bar
    // sliding away does not make the whole sky jump.
    const count = Math.round(
      Math.min(MAX_FLAKES, Math.max(MIN_FLAKES, (width * height) / AREA_PER_FLAKE)),
    );
    flakes.length = Math.min(flakes.length, count);
    while (flakes.length < count) flakes.push(createFlake(width, height));

    const ornamentCount = Math.round(
      Math.min(
        MAX_ORNAMENTS,
        Math.max(MIN_ORNAMENTS, (width * height) / AREA_PER_ORNAMENT),
      ),
    );
    ornaments.length = Math.min(ornaments.length, ornamentCount);
    while (ornaments.length < ornamentCount) ornaments.push(createOrnament());
  }

  function tick(now: number) {
    if (!ctx) return;
    // Clamped, so returning to a background tab does not fling the flakes.
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    const t = now / 1000;
    // Two slow waves out of step: the breeze never visibly repeats.
    const wind = Math.sin(t * 0.13) * 9 + Math.sin(t * 0.31 + 1.7) * 5;

    ctx.clearRect(0, 0, width, height);
    for (const o of ornaments) {
      // Snowflakes breathe gently; sparkles go almost dark between glints.
      const glow = (Math.sin(t * o.pace + o.phase) + 1) / 2;
      ctx.globalAlpha = o.alpha * (o.sparkle ? 0.1 + 0.9 * glow : 0.6 + 0.4 * glow);
      ctx.save();
      ctx.translate(o.fx * width, o.fy * height);
      if (!o.sparkle) ctx.rotate(o.tilt);
      ctx.drawImage(
        o.sparkle ? sparkle : crystal,
        -o.radius,
        -o.radius,
        o.radius * 2,
        o.radius * 2,
      );
      ctx.restore();
    }

    for (const f of flakes) {
      const near = 0.35 + f.depth;
      f.y += f.speed * dt;
      f.x +=
        (wind * near + Math.sin(t * f.flutter + f.phase) * 9 * near) * dt;

      if (f.y > height + MARGIN) {
        f.y = -MARGIN;
        f.x = between(0, width);
      }
      if (f.x > width + MARGIN) f.x = -MARGIN;
      else if (f.x < -MARGIN) f.x = width + MARGIN;

      ctx.globalAlpha = Math.min(f.alpha, 1);
      const size = f.radius * 2;
      if (f.crystal) {
        ctx.save();
        ctx.translate(f.x, f.y);
        ctx.rotate(f.phase + t * f.spin);
        ctx.drawImage(crystal, -f.radius, -f.radius, size, size);
        ctx.restore();
      } else {
        ctx.drawImage(soft, f.x - f.radius, f.y - f.radius, size, size);
      }
    }
    frame = requestAnimationFrame(tick);
  }

  resize();
  window.addEventListener("resize", resize);
  frame = requestAnimationFrame(tick);

  return {
    setColor(next: string) {
      soft = createSoftSprite(next);
      crystal = createCrystalSprite(next);
      sparkle = createSparkleSprite(next);
    },
    stop() {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
    },
  };
}
