import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const items = [
  { title: 'Inbox', role: 'Shared replies, one desk' },
  { title: 'Bulk SMS', role: 'One list, one send' },
  { title: 'Templates', role: 'Write once, send often' },
  { title: 'Numbers', role: 'Claim a sender line' },
  { title: 'Credits', role: 'Pay when you send' },
];

function Portfolio() {
  const rootRef = useRef(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ctx = gsap.context(() => {
      const rows = root.querySelectorAll('.port-item');
      if (reduced) return;
      rows.forEach((row, i) => {
        gsap.fromTo(
          row,
          { opacity: i === 0 ? 1 : 0.22 },
          {
            opacity: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: row,
              start: 'top 72%',
              end: 'top 38%',
              scrub: 1,
            },
          }
        );
        gsap.to(row, {
          opacity: 0.18,
          ease: 'none',
          scrollTrigger: {
            trigger: row,
            start: 'top 28%',
            end: 'top 8%',
            scrub: 1,
          },
        });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section id="how-it-works" className="portfolio-scene" data-role="Inbox" ref={rootRef}>
      <p className="kicker">How it works</p>
      {items.map((item) => (
        <article className="port-item" key={item.title}>
          <h2>{item.title}</h2>
          <p>{item.role}</p>
        </article>
      ))}
    </section>
  );
}

export default Portfolio;
