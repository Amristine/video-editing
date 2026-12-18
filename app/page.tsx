// @ts-nocheck
"use client";
import { useEffect, useState } from "react";
import { Dumbbell, ClipboardList, ChartNoAxesColumnIncreasing, UserRound, Pill, Menu as MenuIcon, X, Sun, Moon, Utensils, Zap } from "lucide-react";
import ProgramCheckout from "./components/ProgramCheckout";


const TOOLS = [
  { icon: ClipboardList, title: "Video editing projects", text: "Organise your footage, edits and deliverables in one clear workflow.",
    screen: ["Current project", [["Main edit", "4K export"], ["Short-form cut", "3 revisions"], ["Next project", "In queue"]] ] },
  { icon: ChartNoAxesColumnIncreasing, title: "Progress", text: "Track completed edits, delivery dates and project progress.",
    screen: ["This month", [["Videos edited", "14"], ["Total footage", "48,200 kg"]], "75%"] },
  { icon: UserRound, title: "Project reviews", text: "Video length, body fat, measurements and photos, with the trend on one chart.",
    screen: ["Check-in", [["Weight", "12 min"], ["Aspect ratio", "16:9"]], "58%"] },
  { icon: Pill, title: "Post-production", text: "Keep captions, colour and audio tasks organised for every delivery.",
    screen: ["Editing checklist", [["Colour grade", "Done"], ["Audio mix", "Taken"], ["Captions", "6 days left"]]] },
];

const Row = ({ a, b }) => (
  <div className="r"><span>{a}</span><b>{b}</b></div>
);
const Bar = ({ w }) => (
  <div className="bar"><i style={{ width: w }} /></div>
);



const PLANS = [
  { id: "m", icon: "1", name: "Monthly", price: "TBA", sub: "Details coming soon", note: "Flexible" },
  { id: "q", icon: "3", name: "Quarterly", price: "TBA", sub: "Details coming soon", note: "Coming soon" },
  { id: "y", icon: "12", name: "Annually", price: "TBA", sub: "Details coming soon", note: "Coming soon", best: true },
];

const FAQS = [
  ["What footage should I provide?", "Share your raw footage, project brief, reference links and any logos or brand assets you want included."],
  ["Can you edit videos for social media?", "Yes. We can prepare vertical edits for Instagram Reels, TikTok and YouTube Shorts."],
  ["Can you edit long-form videos?", "Yes. We can edit YouTube videos, podcasts, interviews and other long-form content."],
  ["How will I receive the final video?", "The finished video is delivered digitally in the agreed format and resolution."],
  ["How is video editing priced?", "Services depends on video length, footage volume, editing complexity and turnaround time."],
];

const COMPARE = [
  ["Plan features and limits", "To be confirmed", "To be confirmed"],
];

function useCountdown(ms) {
  const [target] = useState(() => Date.now() + ms);
  const [left, setLeft] = useState(ms);
  useEffect(() => {
    const t = setInterval(() => setLeft(Math.max(0, target - Date.now())), 1000);
    return () => clearInterval(t);
  }, [target]);
  const d = 864e5, h = 36e5;
  return [Math.floor(left / d), Math.floor((left % d) / h), Math.floor((left % h) / 6e4), Math.floor((left % 6e4) / 1e3)]
    .map((n) => String(n).padStart(2, "0"));
}

function ToolScreen({ tool }) {
  const [title, rows, bar] = tool.screen;
  return (
    <div className="ph" aria-live="polite">
      <h4>{title}</h4>
      {rows.map(([a, b]) => <Row key={a} a={a} b={b} />)}
      {bar && <Bar w={bar} />}
    </div>
  );
}

export default function App() {
  const [menu, setMenu] = useState(false);
  const [theme, setTheme] = useState("light"); // Light mode by default
  const [tool, setTool] = useState(0);
  const [plan, setPlan] = useState("y");

  useEffect(() => {
    const root = document.documentElement;
    if (theme) root.dataset.theme = theme;
    else delete root.dataset.theme;
  }, [theme]);

  const toggleTheme = () => {
    const dark = theme ? theme === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches;
    setTheme(dark ? "light" : "dark");
  };

  const price = PLANS.find((p) => p.id === plan).price;

  return (
    <>
      <header className="top">
        <div className="w nav-inner">
          <a className="logo" href="#top" onClick={() => setMenu(false)}>FRAME Studio<span className="logo-dot">.</span></a>
          <nav className="desktop-nav" aria-label="Main navigation">
            { [["#how", "How it works"], ["#tools", "Tools"], ["#program", "Pricing"], ["#faq", "FAQ"]].map(([h, l]) => (
              <a key={h} href={h}>{l}</a>
            ))}
          </nav>
          <div className="nav-actions">
            <a className="nav-cta" href="#program">Start a project <span aria-hidden="true">↗</span></a>
            <button className="ib theme-toggle" aria-label="Toggle theme" onClick={toggleTheme}>
              {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <button className="ib menu-toggle" aria-label={menu ? "Close menu" : "Open menu"} aria-expanded={menu} onClick={() => setMenu(!menu)}>
              {menu ? <X size={21} /> : <MenuIcon size={21} />}
            </button>
          </div>
        </div>
        <nav className={"menu" + (menu ? " on" : "")} aria-label="Mobile navigation">
          { [["#how", "How it works"], ["#tools", "Tools"], ["#program", "Pricing"], ["#faq", "FAQ"]].map(([h, l]) => (
            <a key={h} href={h} onClick={() => setMenu(false)}>{l}<span aria-hidden="true">↗</span></a>
          ))}
          <a className="mobile-cta" href="#program" onClick={() => setMenu(false)}>Get started <span aria-hidden="true">→</span></a>
        </nav>
      </header>

      <main id="top">
        <div className="w hero">
          <div className="hero-grid">
            <div className="hero-copy">
              <span className="kick">Video editing and post-production</span>
              <h1>Your footage.<br />Your story.<br /><em>One great edit.</em></h1>
              <p className="lead">Turn raw footage into clear, engaging videos with thoughtful cuts, clean audio, captions and polished colour. Everything you need to publish with confidence.</p>
              <a className="btn" href="#program">Discuss your project →</a>
            </div>
            <div className="hero-devices" aria-label="Video editing project preview">
              <img className="hero-monitor" src="/images/Transparent%20Fitness%20Dashboard%20Cutout.png" alt="AV FIT workout dashboard displayed on a desktop monitor" />
              <img className="hero-phone" src="/images/Anime%20Fitness%20Dashboard%20Phone%20Mockup.png" alt="AV FIT workout dashboard on a phone" />
            </div>
          </div>
          <div className="chk"><span><Dumbbell size={18} strokeWidth={2.2} aria-hidden="true" />Creator-focused editing</span><span><Utensils size={18} strokeWidth={2.2} aria-hidden="true" />Editing + post-production</span><span><Zap size={18} strokeWidth={2.2} aria-hidden="true" />Ready-to-publish videos</span></div>
        </div>
        <section id="how">
          <div className="w how">
            <div className="fig">
              <img className="how-standing how-standing-frame frame-one" src="/images/White-Haired%20Anime%20Muscle%20Pose.png" alt="Anime character muscle pose" />
              <img className="how-standing how-standing-frame frame-two" src="/images/anime_dumbbell_character_transparent.png" alt="Anime character holding dumbbells" />
              <img className="how-pushup" src="/images/anime_pushup_background_removed.gif" alt="Anime character doing push-ups" />
            </div>
            <div>
              <h2>How does it work?</h2>
              <p style={{ marginTop: 10, color: "var(--navy2)" }}>A simple, collaborative process takes your footage from first cut to final export.</p>
              <div className="st">
                { [["01", "SHARE YOUR FOOTAGE", "Send your footage, project brief and reference links."],
                  ["02", "PLAN THE EDIT", "Agree on the style, deliverables and timeline before editing begins."],
                  ["03", "REVIEW THE FIRST CUT", "Review the draft and share clear feedback for the agreed revisions."],
                  ["04", "GET THE FINAL CUT", "Receive your finished video, ready for the platforms you use."]].map(([n, t, p]) => (
                  <Step key={n} n={n} title={t} text={p} />
                ))}
              </div>
            </div>
          </div>
        </section>
        <section id="tools">
          <div className="w c">
            <h2>Every edit.<br />One clear story.</h2>
            <p style={{ marginTop: 10, color: "var(--navy2)" }}>The editing services you need to turn raw footage into finished content.</p>
          </div>
          <div className="w tool">
            <div className="tl" role="tablist" aria-label="Hub tools">
              {TOOLS.map((t, i) => (
                <button key={t.title} className="ti" role="tab" aria-selected={tool === i} onClick={() => setTool(i)}>
                  <span className="ic" aria-hidden="true"><t.icon size={21} strokeWidth={2.2} /></span>
                  <div><strong>{t.title}</strong><span>{t.text}</span></div>
                </button>
              ))}
            </div>
            <ToolScreen tool={TOOLS[tool]} />
          </div>
        </section>
        <section>
          <div className="w">
            <div className="card ins">
              <span className="ic">⌂</span>
              <div>
                <span className="kick">Ready for every platform</span>
                <h2 style={{ margin: "6px 0 8px", fontSize: "1.8rem" }}>Your videos. Ready to publish.</h2>
                <p style={{ color: "var(--navy2)" }}>Get platform-ready exports for YouTube, Instagram, TikTok and your website.</p>
              </div>
            </div>
          </div>
        </section>
        <ProgramCheckout />
        <section id="faq">
          <div className="w">
            <h2 className="c">Frequently asked questions</h2>
            {FAQS.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}
          </div>
        </section>
      </main>
      <footer>
        <div className="w">
          <div className="fg">
            <div><a className="logo" href="#top">AV FIT</a><p style={{ marginTop: 8, color: "var(--navy2)" }}>Thoughtful edits. Stronger stories.</p></div>
            <div><h4>EXPLORE</h4><a href="#program">Video editing</a><a href="#how">How it works</a><a href="#faq">FAQs</a></div>
            <div><h4>LEGAL &amp; SUPPORT</h4><a href="/policies/terms-and-conditions">Terms &amp; Conditions</a><a href="/policies/refund-policy">Refund &amp; Cancellation</a><a href="/policies/privacy-policy">Privacy Policy</a><a href="/policies/delivery-policy">Delivery Policy</a><a href="/policies/contact-us">Contact Us</a></div>
          </div>
        </div>
      </footer>
    </>
  );
}

function Step({ n, title, text }) {
  return (
    <>
      <span className="k">STEP {n}</span>
      <div><h3>{title}</h3><p>{text}</p></div>
    </>
  );
}