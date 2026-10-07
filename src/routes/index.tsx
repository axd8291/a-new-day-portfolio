import { createFileRoute } from '@tanstack/react-router';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { ArrowDown, ArrowUpRight, Menu, X, Image, Globe, Mail, ChartNoAxesCombined, FileText, Sun } from 'lucide-react';
import { Button } from '@/components/ui/button';
import headshot from '@/assets/anushree-de-headshot-square.jpg';

const resume = 'https://drive.google.com/file/d/15vwTwfaAYQbdk_UXxVXbjyzA25phNBom/view?usp=sharing';
const linkedin = 'https://www.linkedin.com/in/anushreede/';
const email = 'mailto:anushreede@utexas.edu';
const positioning = 'UT junior using financial rigor and policy insight to solve complex problems. Fidelity modeler turned civic researcher. Summer 2027: buy-side analyst or economic consultant.';
const about = "I'm a UT junior studying Finance, Business Honors, and Plan II, with a certificate in Nonprofits and Social Entrepreneurship. I started at Fidelity modeling investment decisions across equities and fixed income. Now I'm applying that same analytical rigor to policy—uncovering barriers in civic programs that affect thousands. I want to bring this blend of financial precision and social awareness to buy-side investing or economic consulting, where complex analysis drives real decisions.";
const experiences = [
  ['Fidelity (DISE Asset Management), Boston', ' Summer 2026: Built 10 probability-weighted financial models across equities, fixed income, and direct lending; one creative model analyzing shoe-traffic data for HOKA was recognized by leadership for analytical innovation.'],
  ['ACED Research Lab (Dr. Ken-Hou Lin), UT Austin:', ' Analyzed 34K+ HUB certifications and 8K+ workshop registrations across 200 civic programs, identifying critical outreach gaps affecting $500K in annual program value.'],
  ['Paragon Policy, City of Fort Collins (Policy Research Fellow):', ' Led research across 16 resident assistance programs, interviewed staff, documented 7 systemic barriers, and delivered the strongest analytical recommendations among 4 cross-functional teams.'],
];
const skills = ['Excel', 'R Studio', 'Bloomberg Terminal', 'FactSet', 'EMMA', 'Financial Modeling', 'Regression Analysis', 'Framer', 'Adobe Suite', 'Apollo', 'SEO', 'LLMO', 'Spanish (Advanced)', 'Bengali (Conversational)'];
const work = [
  { title: 'Three Brand Content Pieces', description: 'Multi-format creative (video, images, social copy) from one brand brief', date: 'Coming Oct 14', icon: Image },
  { title: 'Campaign Microsite', description: 'A live product launch landing page', date: 'Coming Nov 4', icon: Globe },
  { title: 'IMC Campaign Brief + Email Sequence', description: 'Integrated channel plan and 3-email nurture sequence', date: 'Coming Nov 11', icon: Mail },
  { title: 'CLV Dashboard + Retention Analysis', description: 'Customer lifetime value model for two customer segments', date: 'Coming Nov 16', icon: ChartNoAxesCombined },
  { title: 'One-Page Growth Plan, Capstone', description: 'A defended growth strategy for a real brand', date: 'Coming Dec 7', icon: FileText },
];
const beyond = [
  ['HCA President:', ' Grew client portfolio 33% and sourced 6 new consulting engagements. Host weekly informational sessions to help 40+ students navigate consulting'],
  ['TEDxUTAustin Curation Chair:', ' Curated 15 speakers from 100 applications for 700+ attendees; coached speakers across delivery'],
  ['Passionate about:', ' Policy research, line dancing (currently learning "Rude Dude"), the intersection of finance and social impact'],
];
const nav: Array<[string, string]> = [['View My Work', 'portfolio'], ['About', 'about'], ['Experience', 'experience'], ['Skills', 'skills'], ['Portfolio', 'portfolio'], ['Beyond', 'beyond'], ['Looking For', 'looking-for'], ['AI Disclosure', 'ai-disclosure']];

export const Route = createFileRoute('/')({
  component: Index,
  head: () => ({ meta: [
    { title: 'Anushree De | Portfolio' },
    { name: 'description', content: 'Anushree De — UT Finance, Business Honors, and Plan II junior bringing financial rigor and policy insight to buy-side investing and economic consulting. Seeking a Summer 2027 analyst or research role.' },
    { property: 'og:title', content: 'Anushree De | Portfolio' },
    { property: 'og:description', content: 'Financial rigor. Policy insight. Explore Anushree De’s experience, selected work, and Summer 2027 ambitions.' },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary_large_image' },
  ] }),
});

function Reveal({ children, className = '', scale = false }: { children: ReactNode; className?: string; scale?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    element.classList.add('reveal-ready');
    const observer = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        element.classList.add('revealed');
        observer.disconnect();
      }
    }, { threshold: 0.08 });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  return <div ref={ref} className={`reveal ${scale ? 'reveal-scale' : ''} ${className}`}>{children}</div>;
}

function Index() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? window.scrollY / max : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    const sections = nav.map(([, id]) => document.getElementById(id)).filter((el): el is HTMLElement => el !== null);
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => { if (entry.isIntersecting) setActiveSection(entry.target.id); });
    }, { rootMargin: '-40% 0px -55% 0px' });
    sections.forEach((section) => observer.observe(section));
    return () => { window.removeEventListener('scroll', onScroll); observer.disconnect(); };
  }, []);
  useEffect(() => {
    if (!menuOpen) return;
    const close = (event: KeyboardEvent) => { if (event.key === 'Escape') setMenuOpen(false); };
    window.addEventListener('keydown', close);
    return () => window.removeEventListener('keydown', close);
  }, [menuOpen]);
  return (
    <>
      <header className="site-header">
        <div className="scroll-progress" aria-hidden="true" style={{ transform: `scaleX(${progress})` }} />
        <div className="nav-inner">
          <a href="#top" className="monogram" aria-label="A NEW DAY, back to top"><Sun className="monogram-sun" aria-hidden="true" />A NEW DAY</a>
          <nav className="desktop-nav" aria-label="Main navigation">
            {nav.map(([label, id]) => <a key={label} href={`#${id}`} className={activeSection === id ? 'nav-active' : ''} aria-current={activeSection === id ? 'true' : undefined}>{label}</a>)}
          </nav>
          <Button variant="ghost" size="icon" className="menu-toggle" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen} aria-controls="mobile-navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</Button>
        </div>
        {menuOpen && <nav id="mobile-navigation" className="mobile-nav" aria-label="Mobile navigation">{nav.map(([label, id]) => <a key={label} href={`#${id}`} onClick={() => setMenuOpen(false)}>{label}<ArrowUpRight size={16} aria-hidden="true" /></a>)}</nav>}
      </header>
      <main id="top">
        <section className="hero" aria-labelledby="hero-title">
          <div className="sun" aria-hidden="true" />
          <div className="hero-inner">
            <div className="portrait-wrap"><img className="portrait" src={headshot} alt="Anushree De" fetchPriority="high" /></div>
            <div className="hero-copy">
              <h1 id="hero-title">Anushree (Anu) De</h1>
              <p className="positioning">{positioning}</p>
              <div className="hero-actions">
                <Button asChild className="portfolio-button"><a href="#portfolio">View My Work<ArrowDown aria-hidden="true" /></a></Button>
                <Button asChild className="portfolio-button"><a href={resume} target="_blank" rel="noopener noreferrer">Resume<ArrowUpRight aria-hidden="true" /></a></Button>
                <Button asChild className="portfolio-button"><a href={linkedin} target="_blank" rel="noopener noreferrer">LinkedIn<ArrowUpRight aria-hidden="true" /></a></Button>
                <Button asChild className="portfolio-button"><a href={email}>Email Me<ArrowUpRight aria-hidden="true" /></a></Button>
              </div>
            </div>
          </div>
        </section>
        <section id="about" className="page-section secondary-section">
          <Reveal className="reading-width"><h2>About</h2><p className="body-large">{about}</p></Reveal>
        </section>
        <section id="experience" className="page-section">
          <div className="content-width"><Reveal><h2>Experience</h2></Reveal><div className="experience-list">{experiences.map(([title, text], index) => <Reveal key={title} scale><article className="experience-card"><span className="card-index" aria-hidden="true">0{index + 1}</span><p><strong>{title}</strong>{text}</p></article></Reveal>)}</div></div>
        </section>
        <section id="skills" className="page-section secondary-section"><Reveal className="content-width"><h2>Skills &amp; Tools</h2><ul className="skills-grid">{skills.map((skill) => <li key={skill}>{skill}</li>)}</ul></Reveal></section>
        <section id="portfolio" className="page-section"><div className="content-width"><Reveal><h2>Selected Work: MKT 337H Portfolio</h2></Reveal><div className="work-list">{work.map((item, index) => <Reveal key={item.title} scale><article className="work-card"><div className="work-thumbnail" aria-hidden="true"><item.icon size={44} strokeWidth={1} /><span className="thumbnail-number">0{index + 1}</span></div><div className="work-content"><span className="coming-badge">{item.date}</span><h3>{item.title}</h3><p>{item.description}</p></div></article></Reveal>)}</div></div></section>
        <section id="beyond" className="page-section secondary-section"><Reveal className="content-width"><h2>Beyond the Classroom</h2><ul className="beyond-list">{beyond.map(([title, text]) => <li key={title}><strong>{title}</strong>{text}</li>)}</ul></Reveal></section>
        <section id="looking-for" className="page-section looking-section"><Reveal className="reading-width"><h2>What I'm Looking For</h2><p className="body-large">Summer 2027 analyst or research role at a buy-side firm (Wellington, TRS, UTIMCO, T. Rowe Price, Capital Group) or economic consulting (Analysis Group, Cornerstone). I want to combine financial analysis with real-world impact.</p></Reveal></section>
        <section id="ai-disclosure" className="page-section secondary-section">
          <Reveal className="reading-width">
            <h2>AI Disclosure: How I Built This</h2>
            <p className="body-large">Tools used: Claude (writing) and Lovable (design &amp; build).</p>
            <p className="body-large">I used Claude's interview prompt to pull out my raw material — three experiences with numbers, positioning, and beyond-classroom activities — then had it draft copy for every section. I rewrote the About section and positioning line in my own voice, verified every number against my actual resume, and set the "New Day" sunrise theme myself — a custom design direction, not a template. Lovable rendered the initial site from a detailed build prompt I reviewed and approved; I then reviewed it against the rubric, fixed layout and styling, tested on mobile, and published.</p>
            <p className="body-large">What I changed: multiple rewrites of the About section and positioning line, brand colors and theme chosen by me, proofreading for typos and grammar, and testing every link (resume, LinkedIn, email). The final site reflects my voice and choices, not default AI output. Every claim is true, every link works, and the design is intentional.</p>
          </Reveal>
        </section>
      </main>
      <footer><div className="footer-links"><a href={email}>anushreede@utexas.edu</a><a href={linkedin} target="_blank" rel="noopener noreferrer">https://www.linkedin.com/in/anushreede/</a></div><p>Built with Lovable and Claude. Content written and verified by me.</p></footer>
    </>
  );
}
