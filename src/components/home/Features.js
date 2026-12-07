import { useEffect, useRef } from 'react';
import gsap from 'gsap';

const orbs = [
  { title: 'Inbox', sub: 'desk', size: 132, tone: '' },
  { title: 'THE WEBBY AWARDS', sub: '', size: 158, tone: 'dark' },
  { title: 'Honor', sub: '2026', size: 118, tone: '' },
  { title: 'ADC*UA', sub: '', size: 176, tone: 'sage' },
  { title: 'awwwards.', sub: '', size: 190, tone: 'lime' },
  { title: 'C2', sub: 'design', size: 136, tone: 'dark' },
  { title: 'reddot winner 2026', sub: '', size: 148, tone: '' },
];

function bindBallPhysics(root) {
  const nodes = [...root.querySelectorAll('.bowl-ball')];
  if (!nodes.length) return () => {};
  gsap.set(root, { perspective: 1100 });

  const balls = nodes.map((el) => ({
    el,
    x: 0,
    y: 0,
    z: 0,
    vx: 0,
    vy: 0,
    r: el.offsetWidth / 2,
    baseX: el.offsetLeft,
    baseY: el.offsetTop,
  }));

  const layout = () => {
    balls.forEach((b) => {
      b.r = b.el.offsetWidth / 2;
      b.baseX = b.el.offsetLeft;
      b.baseY = b.el.offsetTop;
    });
  };

  let mx = null;
  let my = null;
  const onMove = (e) => {
    mx = e.clientX;
    my = e.clientY;
  };
  const onLeave = () => {
    mx = null;
    my = null;
  };

  const tick = () => {
    const rootRect = root.getBoundingClientRect();
    balls.forEach((b) => {
      b.baseX = b.el.offsetLeft;
      b.baseY = b.el.offsetTop;
      b.vx += (0 - b.x) * 0.08;
      b.vy += (0 - b.y) * 0.08;
      b.vx *= 0.82;
      b.vy *= 0.82;
      let targetZ = 0;
      if (mx != null) {
        const cx = rootRect.left + b.baseX + b.r + b.x;
        const cy = rootRect.top + b.baseY + b.r + b.y;
        const dist = Math.hypot(mx - cx, my - cy);
        const near = b.r + 36;
        if (dist < near) targetZ = 120 * (1 - dist / near) ** 2;
      }
      b.z += (targetZ - b.z) * 0.2;
      b.x += b.vx;
      b.y += b.vy;
    });

    for (let i = 0; i < balls.length; i += 1) {
      for (let j = i + 1; j < balls.length; j += 1) {
        const a = balls[i];
        const c = balls[j];
        const dx = a.baseX + a.x + a.r - (c.baseX + c.x + c.r);
        const dy = a.baseY + a.y + a.r - (c.baseY + c.y + c.r);
        const dist = Math.hypot(dx, dy) || 0.001;
        const min = a.r + c.r + 4;
        if (dist < min) {
          const nx = dx / dist;
          const ny = dy / dist;
          const push = (min - dist) * 0.5;
          a.x += nx * push;
          a.y += ny * push;
          c.x -= nx * push;
          c.y -= ny * push;
          a.vx += nx * 1.1;
          a.vy += ny * 1.1;
          c.vx -= nx * 1.1;
          c.vy -= ny * 1.1;
        }
      }
    }

    const hot = balls.reduce((best, b) => (b.z > (best?.z || 16) ? b : best), null);
    if (hot && hot.z > 16) {
      balls.forEach((b) => {
        if (b === hot) return;
        const dx = b.baseX + b.x + b.r - (hot.baseX + hot.x + hot.r);
        const dy = b.baseY + b.y + b.r - (hot.baseY + hot.y + hot.r);
        const dist = Math.hypot(dx, dy) || 0.001;
        const reach = hot.r + b.r + 70;
        if (dist < reach) {
          const force = ((reach - dist) / reach) * 2.2 * (hot.z / 120);
          b.vx += (dx / dist) * force;
          b.vy += (dy / dist) * force;
        }
      });
    }

    balls.forEach((b) => {
      b.el.style.zIndex = String(4 + Math.round(b.z / 7));
      gsap.set(b.el, { x: b.x, y: b.y - b.z * 0.14, z: b.z, scale: 1, force3D: true });
    });
  };

  layout();
  root.addEventListener('mousemove', onMove);
  root.addEventListener('mouseleave', onLeave);
  window.addEventListener('resize', layout);
  gsap.ticker.add(tick);
  return () => {
    gsap.ticker.remove(tick);
    root.removeEventListener('mousemove', onMove);
    root.removeEventListener('mouseleave', onLeave);
    window.removeEventListener('resize', layout);
  };
}

function placeOnBowl(field, path) {
  const nodes = [...field.querySelectorAll('.bowl-ball')];
  const svg = path.ownerSVGElement;
  if (!svg || !nodes.length) return;
  const len = path.getTotalLength();
  const fr = field.getBoundingClientRect();
  const pt = svg.createSVGPoint();
  nodes.forEach((el, i) => {
    const t = 0.08 + (0.84 * i) / Math.max(nodes.length - 1, 1);
    const along = path.getPointAtLength(len * t);
    pt.x = along.x;
    pt.y = along.y;
    const screen = pt.matrixTransform(path.getScreenCTM());
    const br = el.offsetWidth / 2;
    el.style.left = `${screen.x - fr.left - br}px`;
    el.style.top = `${screen.y - fr.top - br}px`;
  });
}

function Features() {
  const sceneRef = useRef(null);
  const fieldRef = useRef(null);
  const pathRef = useRef(null);

  useEffect(() => {
    const field = fieldRef.current;
    const path = pathRef.current;
    if (!field || !path) return;

    const sit = () => placeOnBowl(field, path);
    sit();
    requestAnimationFrame(sit);
    const unphysics = bindBallPhysics(field);
    window.addEventListener('resize', sit);
    return () => {
      unphysics();
      window.removeEventListener('resize', sit);
    };
  }, []);

  return (
    <section id="features" className="awards-scene" data-role="Awards" ref={sceneRef}>
      <div className="awards-copy">
        <h2>Awards</h2>
        <p>Over 50 quiet tools including inbox, bulk send, Webby-grade delivery, and San Francisco-speed replies.</p>
      </div>
      <div className="awards-bowl-field" ref={fieldRef}>
        <svg className="awards-bowl" viewBox="0 0 1000 430" preserveAspectRatio="none" aria-hidden="true">
          <path ref={pathRef} d="M 36 28 Q 500 560 964 28" fill="none" stroke="#1c1c1a" strokeWidth="1.4" />
        </svg>
        {orbs.map((orb) => (
          <div
            key={orb.title}
            className={`bowl-ball ${orb.tone}`.trim()}
            style={{ width: orb.size, height: orb.size }}
          >
            {orb.title}
            {orb.sub ? <span>{orb.sub}</span> : null}
          </div>
        ))}
      </div>
    </section>
  );
}

export default Features;
