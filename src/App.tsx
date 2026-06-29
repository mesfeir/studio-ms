import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// Use import.meta.env.BASE_URL so paths are relative to the deployed subpath
// (works at /studio-ms/ through the hub proxy and at / when served standalone)
const BASE = import.meta.env.BASE_URL;
const PHOTOS = [
  { src: `${BASE}assets/web/DSCF0018.jpg`, title: "Untitled No. 01", tag: "Hafnarfjörður, 2023" },
  { src: `${BASE}assets/web/DSCF0092.jpg`, title: "Untitled No. 02", tag: "Hafnarfjörður, 2023" },
  { src: `${BASE}assets/web/DSCF0099.jpg`, title: "Untitled No. 03", tag: "Hafnarfjörður, 2023" },
  { src: `${BASE}assets/web/DSCF0127.jpg`, title: "Untitled No. 04", tag: "Reykjavík, 2023" },
  { src: `${BASE}assets/web/DSCF0175.jpg`, title: "Untitled No. 05", tag: "Hafnarfjörður, 2024" },
  { src: `${BASE}assets/web/DSCF0192.jpg`, title: "Untitled No. 06", tag: "Hafnarfjörður, 2024" },
  { src: `${BASE}assets/web/DSCF0225.jpg`, title: "Untitled No. 07", tag: "Hafnarfjörður, 2024" },
  { src: `${BASE}assets/web/DSCF0944.jpg`, title: "Untitled No. 08", tag: "Hafnarfjörður, 2024" },
];

const SERVICES = [
  { num: "01", title: "Editorial Photography", desc: "Magazine features, lookbooks, narrative commissions." },
  { num: "02", title: "Portrait Sessions", desc: "Studio and on-location, directed, considered." },
  { num: "03", title: "Travel & Landscape", desc: "Long-form personal projects, slow fieldwork." },
  { num: "04", title: "Brand & Campaign", desc: "Working with fashion and lifestyle brands." },
];

const NAV = ["Index", "Work", "Studio", "Journal", "Reach Out"];

function useClock() {
  const [time, setTime] = useState(() => new Date());
  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(t);
  }, []);
  return time.toTimeString().slice(0, 8);
}

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");

    // Fail-safe: always force content visible after 800ms, regardless of viewport
    // (mobile headless capture can fire before IntersectionObserver activates)
    const safety = setTimeout(() => {
      document.querySelectorAll(".reveal:not(.in)").forEach((el) => el.classList.add("in"));
    }, 800);

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      els.forEach((el) => el.classList.add("in"));
      return () => clearTimeout(safety);
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.05, rootMargin: "0px 0px 0% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => {
      clearTimeout(safety);
      io.disconnect();
    };
  }, []);
}

function useHeroParallax(ref: React.RefObject<HTMLElement>) {
  useEffect(() => {
    if (!ref.current) return;
    const ctx = gsap.context(() => {
      gsap.to(".hero__media img", {
        yPercent: 18,
        ease: "none",
        scrollTrigger: {
          trigger: ref.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
      gsap.to(".hero__wordmark", {
        yPercent: -12,
        ease: "none",
        scrollTrigger: {
          trigger: ref.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }, ref);
    return () => ctx.revert();
  }, [ref]);
}

function useFeatureParallax() {
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".feature__img").forEach((img) => {
        gsap.to(img, {
          yPercent: -10,
          ease: "none",
          scrollTrigger: {
            trigger: img,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });
      });
    });
    return () => ctx.revert();
  }, []);
}

function App() {
  const heroRef = useRef<HTMLElement>(null);
  const time = useClock();
  useReveal();
  useHeroParallax(heroRef);
  useFeatureParallax();

  // Mark JS ready so reveal hide-state activates only after hydration
  useEffect(() => {
    document.documentElement.classList.add("js-ready");
  }, []);

  return (
    <>
      {/* NAV */}
      <nav className="nav">
        <a href="#top" className="nav__brand">Studio MS</a>
        <ul className="nav__menu">
          {NAV.map((n) => (
            <li key={n}><a href={`#${n.toLowerCase().replace(/\s+/g, "-")}`}>{n}</a></li>
          ))}
        </ul>
        <a href="#reach-out" className="nav__cta">
          <span className="nav__dot" /> Reach Out
        </a>
      </nav>

      {/* HERO */}
      <header ref={heroRef} className="hero" id="top">
        <div className="hero__media">
          <img src={`${BASE}assets/web/DSCF0127.jpg`} alt="Hero" />
        </div>
        <div className="hero__scrim" />
        <div className="hero__meta">{time} · UTC</div>
        <div className="hero__content">
          <p className="hero__eyebrow">
            Editorial photography for fashion, landscape &amp; the quiet hours.
          </p>
        </div>
        <h1 className="hero__wordmark">STUDIO MS</h1>
      </header>

      {/* MARQUEE */}
      <div className="marquee" aria-hidden>
        <div className="marquee__track">
          {[...Array(2)].map((_, i) => (
            <div key={i} className="marquee__item">
              <span>Selected Work 2023–2024</span>
              <span className="marquee__star">✦</span>
              <span>Editorial</span>
              <span className="marquee__star">✦</span>
              <span>Portrait</span>
              <span className="marquee__star">✦</span>
              <span>Landscape</span>
              <span className="marquee__star">✦</span>
              <span>Travel</span>
              <span className="marquee__star">✦</span>
              <span>Based in Reykjavík</span>
              <span className="marquee__star">✦</span>
            </div>
          ))}
        </div>
      </div>

      {/* ABOUT */}
      <section className="section about rail" id="index">
        <div className="about__grid">
          <div className="about__label reveal">(About)</div>
          <div>
            <p className="about__body reveal">
              <em>Studio MS</em> is the working practice of photographer Melhem Sfeir. A small,
              considered body of work in editorial, portrait and landscape &mdash; made
              patiently, mostly in the North Atlantic, occasionally elsewhere.
            </p>
            <a href="#studio" className="about__link reveal reveal--delay-1">More about the studio</a>

            <div className="about__numbers">
              <div className="about__num reveal reveal--delay-1">
                <div className="about__num-val">12</div>
                <div className="about__num-lbl">Years shooting</div>
              </div>
              <div className="about__num reveal reveal--delay-2">
                <div className="about__num-val">38</div>
                <div className="about__num-lbl">Editorial features</div>
              </div>
              <div className="about__num reveal reveal--delay-3">
                <div className="about__num-val">07</div>
                <div className="about__num-lbl">Countries</div>
              </div>
              <div className="about__num reveal reveal--delay-4">
                <div className="about__num-val">∞</div>
                <div className="about__num-lbl">Frames left</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SELECTED WORKS */}
      <section className="section work rail" id="work">
        <div className="work__header">
          <h2 className="work__title reveal">Selected Work</h2>
          <a href="#all" className="work__view-all reveal">View archive →</a>
        </div>

        <div className="work__grid">
          <a href="#" className="work__item work__item--hero reveal">
            <img src={PHOTOS[0].src} alt={PHOTOS[0].title} loading="lazy" />
            <div className="work__caption">
              <h3>{PHOTOS[0].title}</h3>
              <span>{PHOTOS[0].tag}</span>
            </div>
          </a>

          <a href="#" className="work__item work__item--wide reveal">
            <img src={PHOTOS[1].src} alt={PHOTOS[1].title} loading="lazy" />
            <div className="work__caption">
              <h3>{PHOTOS[1].title}</h3>
              <span>{PHOTOS[1].tag}</span>
            </div>
          </a>

          <a href="#" className="work__item work__item--tall reveal">
            <img src={PHOTOS[2].src} alt={PHOTOS[2].title} loading="lazy" />
            <div className="work__caption">
              <h3>{PHOTOS[2].title}</h3>
              <span>{PHOTOS[2].tag}</span>
            </div>
          </a>

          <a href="#" className="work__item work__item--square reveal">
            <img src={PHOTOS[3].src} alt={PHOTOS[3].title} loading="lazy" />
            <div className="work__caption">
              <h3>{PHOTOS[3].title}</h3>
              <span>{PHOTOS[3].tag}</span>
            </div>
          </a>

          <a href="#" className="work__item work__item--square reveal">
            <img src={PHOTOS[4].src} alt={PHOTOS[4].title} loading="lazy" />
            <div className="work__caption">
              <h3>{PHOTOS[4].title}</h3>
              <span>{PHOTOS[4].tag}</span>
            </div>
          </a>

          <a href="#" className="work__item work__item--square reveal">
            <img src={PHOTOS[5].src} alt={PHOTOS[5].title} loading="lazy" />
            <div className="work__caption">
              <h3>{PHOTOS[5].title}</h3>
              <span>{PHOTOS[5].tag}</span>
            </div>
          </a>

          <a href="#" className="work__item work__item--half reveal">
            <img src={PHOTOS[6].src} alt={PHOTOS[6].title} loading="lazy" />
            <div className="work__caption">
              <h3>{PHOTOS[6].title}</h3>
              <span>{PHOTOS[6].tag}</span>
            </div>
          </a>

          <a href="#" className="work__item work__item--half reveal">
            <img src={PHOTOS[7].src} alt={PHOTOS[7].title} loading="lazy" />
            <div className="work__caption">
              <h3>{PHOTOS[7].title}</h3>
              <span>{PHOTOS[7].tag}</span>
            </div>
          </a>
        </div>
      </section>

      {/* FEATURE */}
      <section className="feature">
        <img className="feature__img" src={`${BASE}assets/web/DSCF0944.jpg`} alt="Featured" />
        <div className="feature__caption">— From the field, 2024</div>
      </section>

      {/* SERVICES */}
      <section className="section services rail" id="studio">
        <div className="services__label reveal">(What I do)</div>
        <ul className="services__list">
          {SERVICES.map((s) => (
            <li key={s.num} className="services__row reveal">
              <span className="services__num">{s.num} /</span>
              <span>{s.title}</span>
              <span className="services__arrow">→</span>
            </li>
          ))}
        </ul>
      </section>

      {/* CTA */}
      <section className="cta rail" id="reach-out">
        <h2 className="cta__headline reveal">
          Let's make <em>something</em> considered.
        </h2>
        <p className="cta__sub reveal reveal--delay-1">
          Available for editorial commissions, brand campaigns, and select
          long-form personal projects. Based in Reykjavík, working worldwide.
        </p>
        <a href="mailto:hello@studioms.co" className="cta__button reveal reveal--delay-2">
          Start a conversation
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M7 17L17 7M9 7h8v8" />
          </svg>
        </a>
      </section>

      {/* FOOTER */}
      <footer className="footer" id="journal">
        <div className="footer__grid">
          <div className="footer__brand reveal">STUDIO MS</div>
          <div className="footer__col reveal reveal--delay-1">
            <h4>Studio</h4>
            <ul>
              <li><a href="#">About</a></li>
              <li><a href="#">Process</a></li>
              <li><a href="#">Press</a></li>
              <li><a href="#">Journal</a></li>
            </ul>
          </div>
          <div className="footer__col reveal reveal--delay-2">
            <h4>Work</h4>
            <ul>
              <li><a href="#">Editorial</a></li>
              <li><a href="#">Portrait</a></li>
              <li><a href="#">Landscape</a></li>
              <li><a href="#">Archive</a></li>
            </ul>
          </div>
          <div className="footer__col reveal reveal--delay-3">
            <h4>Connect</h4>
            <ul>
              <li><a href="mailto:hello@studioms.co">hello@studioms.co</a></li>
              <li><a href="#">Instagram</a></li>
              <li><a href="#">Are.na</a></li>
              <li><a href="#">Substack</a></li>
            </ul>
          </div>
        </div>
        <div className="footer__bottom">
          <span>© 2024 Studio MS. All rights reserved.</span>
          <a href="#top" className="footer__top" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }}>
            Back to top ↑
          </a>
        </div>
      </footer>
    </>
  );
}

export default App;
