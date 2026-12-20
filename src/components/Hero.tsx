import { useEffect, useRef } from 'react';
import { profile } from '../data/content';
import { GitHubIcon, LinkedInIcon, ResumeIcon } from './Icons';

type HeroProps = {
  onOpenResume: () => void;
};

function drawSilk(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  ctx.save();
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.scale(2, 2);

  const cubic = (p: number[], t: number) => [0, 1].map((k) => p[k] * (1 - t) ** 3 + 3 * p[k + 2] * t * (1 - t) ** 2 + 3 * p[k + 4] * t * t * (1 - t) + p[k + 6] * t ** 3);
  const palette = (stops: [number, string][]) => stops.map(([at, h]) => [at, h.match(/../g)!.map((n) => parseInt(n, 16))] as const);
  const mix = (stops: readonly (readonly [number, number[]])[], t: number) => {
    let i = 1;
    while (i < stops.length - 1 && t > stops[i][0]) i++;
    const [s, a] = stops[i - 1];
    const [e, b] = stops[i];
    return a.map((n, k) => n + (b[k] - n) * Math.min(1, Math.max(0, (t - s) / (e - s))));
  };

  function material(a: number[], b: number[], outer: [number, string][], inner: [number, string][], sheen: (t: number, u: number) => number, fade = false) {
    const n = 680;
    const lo = palette(outer);
    const hi = palette(inner);
    const shape = new Path2D();
    shape.moveTo(a[0], a[1]);
    shape.bezierCurveTo(a[2], a[3], a[4], a[5], a[6], a[7]);
    shape.lineTo(b[6], b[7]);
    shape.bezierCurveTo(b[4], b[5], b[2], b[3], b[0], b[1]);
    shape.closePath();
    ctx!.save();
    ctx!.clip(shape);
    let prevA = cubic(a, 0);
    let prevB = cubic(b, 0);
    for (let j = 1; j <= n; j++) {
      const t = j / n;
      const p = cubic(a, t);
      const q = cubic(b, t);
      const g = ctx!.createLinearGradient(p[0], p[1], q[0], q[1]);
      const dark = mix(lo, t);
      const light = mix(hi, t);
      for (const u of [0, 0.025, 0.15, 0.34, 0.58, 0.76, 0.94, 0.994, 1]) {
        const shine = sheen(t, u) + (u === 0 || u === 1 ? 0.105 : 0);
        const rgb = dark.map((v, k) => {
          const base = v + (light[k] - v) * u;
          return Math.round(base + shine * (255 - base));
        });
        g.addColorStop(u, `rgb(${rgb.join(',')})`);
      }
      ctx!.beginPath();
      ctx!.moveTo(prevA[0], prevA[1]);
      ctx!.lineTo(p[0], p[1]);
      ctx!.lineTo(q[0], q[1]);
      ctx!.lineTo(prevB[0], prevB[1]);
      ctx!.closePath();
      ctx!.lineWidth = 2.35;
      ctx!.fillStyle = g;
      ctx!.strokeStyle = g;
      ctx!.fill();
      ctx!.stroke();
      prevA = p;
      prevB = q;
    }
    if (fade) {
      const f = ctx!.createLinearGradient(76, 500, 613, 400);
      f.addColorStop(0, '#fff');
      f.addColorStop(0.32, '#fffffff8');
      f.addColorStop(0.6, '#ffffff99');
      f.addColorStop(1, '#ffffff00');
      ctx!.fillStyle = f;
      ctx!.fillRect(0, 0, 1100, 700);
    }
    ctx!.restore();
  }

  const gleam = (v: number, w: number) => Math.exp((-v * v) / (w * w));
  material(
    [543, 205, 641, 47, 914, 14, 1140, 110],
    [508, 296, 572, 153, 882, 150, 1140, 387],
    [[0, '0045ff'], [0.27, '427aff'], [0.46, '90beff'], [0.69, '407bff'], [0.96, '0038f5'], [1, '0229f4']],
    [[0, '00179d'], [0.24, '0026ec'], [0.39, '064bff'], [0.75, '1059ff'], [1, '000eb9']],
    (t, u) => 0.18 * gleam(t - 0.42 - 0.18 * u, 0.18) + 0.078 * gleam(u - 0.08, 0.14),
  );
  material(
    [543, 205, 458, 341, 737, 299, 674, 447],
    [508, 296, 447, 421, 681, 435, 620, 537],
    [[0, '4b85ff'], [0.2, '002bea'], [0.6, '0024df'], [0.86, '3067fa'], [1, '84aaff']],
    [[0, '001080'], [0.34, '0019a0'], [0.65, '042eda'], [1, '0021cf']],
    (t, u) => 0.32 * gleam(t - 0.6 + 0.42 * u, 0.23),
  );
  material(
    [105, 486, 310, 292, 638, 534, 674, 447],
    [105, 655, 315, 424, 545, 676, 620, 537],
    [[0, 'ffffff'], [0.29, '609aff'], [0.52, '448cff'], [0.73, '0953ff'], [0.91, '0020dc'], [1, '0021cf']],
    [[0, 'f6fbff'], [0.32, '004dff'], [0.59, '074efe'], [0.81, '002fe5'], [0.93, '235afa'], [1, '84aaff']],
    (t, u) => 0.21 * gleam(t - 0.52 - 0.2 * u, 0.13),
    true,
  );
  ctx.restore();
}

export function Hero({ onOpenResume }: HeroProps) {
  const silkRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = silkRef.current;
    if (!canvas) return;
    drawSilk(canvas);

    const onScroll = () => {
      canvas.style.setProperty('--shift', `${Math.min(27, window.scrollY * 0.07)}px`);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="first">
      <canvas id="silk" ref={silkRef} width={2200} height={1280} aria-hidden="true" />
      <section className="hero wrapper" aria-labelledby="identity">
        <div className="hero-copy">
          <div className="status">{profile.status}</div>
          <h1 id="identity">
            {profile.name}{' '}
            <span className="hero-role">
              {profile.titleLines.map((line) => (
                <span key={line}>{line}{' '}</span>
              ))}
            </span>
          </h1>
          <p className="sub">{profile.intro}</p>
          <div className="row">
            <button className="btn blue" id="resumeButton" aria-haspopup="dialog" type="button" onClick={onOpenResume}>
              <ResumeIcon />
              View résumé
            </button>
            <a className="social" href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile" title="GitHub">
              <GitHubIcon />
            </a>
            <a className="social" href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile" title="LinkedIn">
              <LinkedInIcon />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
