import { useCallback, useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Loader from '../../components/home/Loader';
import Hero from '../../components/home/Hero';
import Intro from '../../components/home/Intro';
import Portfolio from '../../components/home/Portfolio';
import Story from '../../components/home/Story';
import Principles from '../../components/home/Principles';
import Features from '../../components/home/Features';
import Help from '../../components/home/Help';
import Articles from '../../components/home/Articles';
import Clients from '../../components/home/Clients';
import Pricing from '../../components/home/Pricing';
import './home.css';

gsap.registerPlugin(ScrollTrigger);

function HomePage() {
  const [ready, setReady] = useState(false);
  const finishLoad = useCallback(() => setReady(true), []);

  useEffect(() => {
    document.body.style.overflow = ready ? '' : 'hidden';
    if (!ready) {
      return () => {
        document.body.style.overflow = '';
      };
    }

    ScrollTrigger.refresh();
    const hash = window.location.hash;
    if (hash) {
      window.requestAnimationFrame(() => {
        document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' });
      });
    }

    const nodes = document.querySelectorAll('[data-role]');
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            window.dispatchEvent(new CustomEvent('bitchat-role', { detail: entry.target.dataset.role }));
          }
        });
      },
      { threshold: 0.32 }
    );
    nodes.forEach((n) => io.observe(n));
    return () => {
      document.body.style.overflow = '';
      io.disconnect();
    };
  }, [ready]);

  return (
    <>
      {!ready && <Loader onDone={finishLoad} />}
      <main className="home-editorial">
        <Hero ready={ready} />
        <Intro />
        <Portfolio />
        <Story />
        <Principles />
        <Features />
        <Clients />
        <Help />
        <Articles />
        <Pricing />
      </main>
    </>
  );
}

export default HomePage;
