import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const cards = [
  { title: 'People are the biggest value', icon: 'person' },
  { title: 'Flexibility is a superpower', icon: 'flex' },
  { title: 'Do your best or don’t start', icon: 'toggle' },
  { title: 'Good communication leads to success', icon: 'play' },
];

function Principles() {
  const rootRef = useRef(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ctx = gsap.context(() => {
      if (reduced) return;
      gsap.from(root.querySelectorAll('.principle-card'), {
        y: 36,
        opacity: 0,
        stagger: 0.08,
        duration: 0.8,
        ease: 'power2.out',
        scrollTrigger: { trigger: root, start: 'top 78%' },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section className="principles-scene" data-role="Desk" ref={rootRef}>
      <div className="principles-head">
        <div>
          <h2>
            Key <em>Principles</em>
          </h2>
          <p className="pill-line">I follow and believe in</p>
        </div>
        <div className="principles-quote">
          <p>
            “For us, SMS is about problem solving, communicating an objective, and helping people
            reply.”
          </p>
          <p>
            Everything you can send is possible when the desk is quiet, the list is clean, and the
            team can see every thread.
          </p>
        </div>
      </div>
      <div className="principles-grid">
        {cards.map((c) => (
          <article className="principle-card" key={c.title}>
            <span className={`p-icon ${c.icon}`} aria-hidden="true" />
            <h3>{c.title}</h3>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Principles;
