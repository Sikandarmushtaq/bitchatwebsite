import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const posts = [
  { tag: 'BitChat', icon: 'star', title: 'How to write SMS people actually read', year: '2026' },
  { tag: 'BitChat', icon: 'check', title: 'The quiet bulk-send checklist', year: '2026' },
  { tag: 'BitChat', icon: 'drop', title: 'Shared inbox, fewer dropped replies', year: '2026' },
];

const tilts = [-5, -1.5, 2.5];

function Articles() {
  const rootRef = useRef(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ctx = gsap.context(() => {
      const tickets = root.querySelectorAll('.ticket');
      tickets.forEach((el, i) => gsap.set(el, { rotate: tilts[i] }));
      if (reduced) return;
      gsap.from(tickets, {
        y: 50,
        opacity: 0,
        stagger: 0.1,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: { trigger: root, start: 'top 80%' },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section className="articles-scene" data-role="Writer" ref={rootRef}>
      <h2>
        Articles &amp;
        <br />
        Publications
      </h2>
      <div className="ticket-stack">
        {posts.map((p) => (
          <article className="ticket" key={p.title}>
            <span className="ticket-tag">{p.tag}</span>
            <span className={`ticket-icon ${p.icon}`} aria-hidden="true" />
            <p>{p.title}</p>
            <span className="ticket-year">{p.year}</span>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Articles;
