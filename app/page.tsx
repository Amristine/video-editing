"use client";

import { useState } from "react";
import { Menu, X, Sun, Moon, Play, Clapperboard, Scissors, Film, AudioLines, Captions, Palette, ArrowUpRight, Check } from "lucide-react";

const services = [
  { icon: Clapperboard, title: "YouTube video editing", text: "Long-form videos with clean pacing, engaging cuts, graphics and sound." },
  { icon: Scissors, title: "Short-form reels", text: "Fast, attention-grabbing edits for Instagram Reels, TikTok and YouTube Shorts." },
  { icon: Captions, title: "Subtitles & captions", text: "Readable animated captions, accurate subtitles and on-screen text." },
  { icon: AudioLines, title: "Audio cleanup", text: "Dialogue cleanup, balanced levels, sound effects and music placement." },
  { icon: Palette, title: "Colour grading", text: "Consistent colour, mood and finishing that gives footage a polished look." },
  { icon: Film, title: "Brand & promo videos", text: "Product videos, ads, launches and social content built around your message." },
];

const steps = [
  ["01", "Share your footage", "Send your raw clips, reference links, brief and any brand assets."],
  ["02", "We shape the edit", "We organise the footage, build the story and create the first cut."],
  ["03", "Review the draft", "Share feedback and request revisions based on the agreed scope."],
  ["04", "Get your final video", "Receive the finished export in the formats agreed for your platforms."],
];

const faqs = [
  ["What type of videos do you edit?", "YouTube videos, reels, shorts, promotional videos, podcasts and other social-first content."],
  ["How do I get started?", "Send a short description of your project, footage details, reference links and your deadline using the contact form."],
  ["How much does editing cost?", "Pricing depends on video length, footage volume, editing complexity and turnaround. Contact us for a project quote."],
  ["Can I request revisions?", "Yes. Revision rounds and the feedback process are agreed before the project starts."],
  ["Which formats do you deliver?", "We can agree exports for YouTube, Instagram, TikTok, websites or your other intended platforms."],
];

export default function Home() {
  const [menu, setMenu] = useState(false);
  const [theme, setTheme] = useState("dark");

  function toggleTheme() {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.dataset.theme = next;
  }

  return (
    <>
      <header className="top">
        <div className="w nav-inner">
          <a className="logo" href="#top">FRAME<span className="logo-dot">.</span></a>
          <nav className="desktop-nav" aria-label="Main navigation">
            {[["#services","Services"],["#work","Our process"],["#about","About"],["#faq","FAQ"]].map(([href,label]) => <a key={href} href={href}>{label}</a>)}
          </nav>
          <div className="nav-actions">
            <a className="nav-cta" href="#contact">Start a project <ArrowUpRight size={16}/></a>
            <button className="ib" aria-label="Toggle theme" onClick={toggleTheme}>{theme === "dark" ? <Sun size={18}/> : <Moon size={18}/>}</button>
            <button className="ib menu-toggle" aria-label="Toggle menu" onClick={() => setMenu(!menu)}>{menu ? <X/> : <Menu/>}</button>
          </div>
        </div>
        <nav className={"menu" + (menu ? " on" : "")}>
          {[["#services","Services"],["#work","Our process"],["#about","About"],["#faq","FAQ"]].map(([href,label]) => <a key={href} href={href} onClick={() => setMenu(false)}>{label}</a>)}
          <a className="mobile-cta" href="#contact" onClick={() => setMenu(false)}>Start a project ↗</a>
        </nav>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-grid">
            <div className="hero-copy">
              <span className="kick">VIDEO EDITING · POST-PRODUCTION</span>
              <h1>Make every<br/>second <em>count.</em></h1>
              <p className="lead">We turn raw footage into videos people want to watch. Thoughtful storytelling, sharp edits and polished visuals for creators and brands.</p>
              <a className="btn" href="#contact">Let’s make your video <ArrowUpRight size={17}/></a>
              <small>From raw footage to ready-to-publish.</small>
            </div>
            <div className="hero-devices" aria-label="Video editing workspace preview">
              <div className="edit-preview">
                <div className="preview-top"><span><i/> NOW EDITING</span><span>PROJECT_024.mp4</span></div>
                <div className="preview-screen"><div className="play-mark"><Play size={34} fill="currentColor"/></div><span className="screen-tag">YOUR STORY, FRAME BY FRAME</span></div>
                <div className="timeline-label"><span>00:00</span><span>00:15</span><span>00:30</span><span>00:45</span></div>
                <div className="timeline"><i/><i/><i/><i/></div>
                <div className="timeline audio"><i/></div>
              </div>
              <div className="floating-tag"><Film size={18}/> CUT · COLOUR · SOUND</div>
            </div>
          </div>
          <div className="chk"><span><Check size={17}/> Creator content</span><span><Check size={17}/> Brand storytelling</span><span><Check size={17}/> Social-first edits</span></div>
        </section>

        <section id="services">
          <div className="w c">
            <span className="kick">WHAT WE DO</span>
            <h2>Editing that gives<br/>your footage <em>purpose.</em></h2>
            <p style={{marginTop:12,color:"var(--navy2)"}}>The details matter. We bring every part of your video together.</p>
          </div>
          <div className="w service-grid">
            {services.map(({icon:Icon,title,text},i) => <article className="card service-card" key={title}><span className="service-icon"><Icon size={24}/></span><span className="service-number">0{i+1}</span><h3>{title}</h3><p>{text}</p></article>)}
          </div>
        </section>

        <section id="work">
          <div className="w how">
            <div className="process-art"><div className="process-window"><div className="window-dots"><i/><i/><i/></div><div className="process-bars"><i/><i/><i/><i/><i/></div><div className="process-caption">FROM RAW TO REFINED</div></div><div className="process-stamp">POST<br/>PRODUCTION</div></div>
            <div>
              <span className="kick">A SIMPLE WORKFLOW</span>
              <h2>From first cut<br/>to <em>final frame.</em></h2>
              <p style={{marginTop:10,color:"var(--navy2)"}}>A clear process keeps your project moving and your vision at the centre.</p>
              <div className="st">{steps.map(([n,title,text]) => <Step key={n} n={n} title={title} text={text}/>)}</div>
            </div>
          </div>
        </section>

        <section id="about">
          <div className="w">
            <div className="about-panel">
              <span className="kick">THE FRAME APPROACH</span>
              <h2>Good editing is<br/>felt, not noticed.</h2>
              <p>Every cut should have a reason. We focus on rhythm, clarity and detail so your message stays front and centre. Whether you’re building a channel or sharing a brand story, the goal is simple: make the video work for its audience.</p>
              <a className="btn o" href="#contact">Tell us about your project <ArrowUpRight size={17}/></a>
            </div>
          </div>
        </section>

        <section id="faq">
          <div className="w faq-wrap">
            <span className="kick">GOOD TO KNOW</span>
            <h2>Frequently asked<br/><em>questions.</em></h2>
            {faqs.map(([q,a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}
          </div>
        </section>

        <section id="contact">
          <div className="w">
            <div className="contact-panel">
              <span className="kick">HAVE A PROJECT IN MIND?</span>
              <h2>Let’s make<br/><em>something good.</em></h2>
              <p>Tell us what you’re creating, what footage you have and when you need it. We’ll get back to you to discuss the next steps.</p>
              <a className="btn" href="mailto:hello@framestudio.example?subject=Video%20editing%20project%20enquiry">Discuss your project <ArrowUpRight size={17}/></a>
              <small>Replace hello@framestudio.example with your preferred business email before launch.</small>
            </div>
          </div>
        </section>
      </main>

      <footer><div className="w"><div className="fg">
        <div><a className="logo" href="#top">FRAME<span className="logo-dot">.</span></a><p style={{marginTop:8,color:"var(--navy2)"}}>Thoughtful edits. Stronger stories.</p></div>
        <div><h4>EXPLORE</h4><a href="#services">Services</a><a href="#work">Our process</a><a href="#about">About</a><a href="#faq">FAQs</a></div>
        <div><h4>GET IN TOUCH</h4><a href="#contact">Start a project</a><a href="mailto:hello@framestudio.example">Email</a></div>
      </div><p className="copyright">© {new Date().getFullYear()} FRAME Studio. All rights reserved.</p></div></footer>
    </>
  );
}

function Step({n,title,text}: {n:string;title:string;text:string}) {
  return <><span className="k">STEP {n}</span><div><h3>{title}</h3><p>{text}</p></div></>;
}
