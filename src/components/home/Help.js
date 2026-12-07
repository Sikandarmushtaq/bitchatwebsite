import { useEffect, useRef } from 'react';
import gsap from 'gsap';

const services = [
  { title: 'Inbox', x: '28%', y: '48%', size: 168 },
  { title: 'Bulk send', x: '48%', y: '38%', size: 190 },
  { title: 'Templates', x: '18%', y: '62%', size: 150 },
  { title: 'Numbers', x: '52%', y: '58%', size: 176 },
  { title: 'Credits', x: '38%', y: '72%', size: 140 },
];

function Help() {
  const rootRef = useRef(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    gsap.set(root, { perspective: 1000 });
    const orbs = root.querySelectorAll('.hover-orb');
    const offs = [];
    orbs.forEach((el) => {
      const enter = () => gsap.to(el, { z: 110, y: -22, scale: 1.14, duration: 0.48, ease: 'power3.out' });
      const leave = () => gsap.to(el, { z: 0, y: 0, scale: 1, duration: 0.55, ease: 'power3.out' });
      el.addEventListener('mouseenter', enter);
      el.addEventListener('mouseleave', leave);
      offs.push(() => {
        el.removeEventListener('mouseenter', enter);
        el.removeEventListener('mouseleave', leave);
      });
    });
    return () => offs.forEach((fn) => fn());
  }, []);

  return (
    <section className="help-scene" data-role="Consultant" ref={rootRef}>
      <svg className="help-arc" viewBox="0 0 1000 520" aria-hidden="true">
        <defs>
          <path id="helpPath" d="M80,460 A430,430 0 0,1 920,460" />
        </defs>
        <text>
          <textPath href="#helpPath" startOffset="50%" textAnchor="middle">
            Let’s see how we may help you
          </textPath>
        </text>
      </svg>
      {services.map((s) => (
        <div
          key={s.title}
          className="help-orb hover-orb"
          style={{ left: s.x, top: s.y, width: s.size, height: s.size }}
        >
          {s.title}
        </div>
      ))}
    </section>
  );
}

export default Help;
