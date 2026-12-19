// @ts-nocheck
"use client";
import { useEffect, useState } from "react";
import { Dumbbell, ClipboardList, ChartNoAxesColumnIncreasing, UserRound, Pill, Menu as MenuIcon, X, Sun, Moon, Utensils, Zap } from "lucide-react";
import ProgramCheckout from "./components/ProgramCheckout";


const TOOLS = [
  { icon: ClipboardList, title: "Course projects", text: "Practise with guided projects and build your editing skills step by step.",
    screen: ["Current lesson", [["Lesson 01", "Getting started"], ["Practice task", "Hands-on"], ["Next lesson", "Up next"]] ] },
  { icon: ChartNoAxesColumnIncreasing, title: "Learning progress", text: "Track completed lessons, practice projects and the skills you are building.",
    screen: ["Your learning", [["Lessons done", "08"], ["Practice time", "3.5 hrs"]], "75%"] },
  { icon: UserRound, title: "Skill practice", text: "Apply each lesson with practical editing exercises and review your results.",
    screen: ["Skill check", [["Cutting", "Basics"], ["Timeline", "Editing"]], "58%"] },
  { icon: Pill, title: "Editing skills", text: "Learn clean cuts, smooth transitions, colour correction, audio and captions.",
    screen: ["Skills checklist", [["Colour grading", "Done"], ["Audio editing", "Done"], ["Captions", "Next lesson"]]] },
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
  ["Do I need experience to start learning?", "No prior experience is needed. Start with the basics and follow the lessons step by step."],
  ["What will I learn in the course?", "Learn video editing fundamentals, timelines, cuts, transitions, audio, colour correction and exporting."],
  ["Will I get practical projects?", "Yes. Lessons include practical exercises so you can apply each skill as you learn."],
  ["Can I learn at my own pace?", "You can work through the course lessons at a pace that suits your schedule."],
  ["Will this help me build a portfolio?", "The practice projects can help you build sample edits and demonstrate your progress."],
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
            <a className="nav-cta" href="#program">Explore the course <span aria-hidden="true">↗</span></a>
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
              <span className="kick">Learn video editing from the ground up</span>
              <h1>Your footage.<br />Your story.<br /><em>One great edit.</em></h1>
              <p className="lead">Go from beginner to confident editor with structured lessons, hands-on projects and practical skills you can use to create videos for YouTube, social media and beyond.</p>
              <a className="btn" href="#program">Start learning →</a>
            </div>
            <div className="hero-devices" aria-label="Video editing project preview">
              <img className="hero-monitor" src="/images/FRAME%20Studio%20Video%20Editing%20Course.png" alt="FRAME Studio video editing course dashboard displayed on a desktop monitor" />
              <img className="hero-phone" src="/images/Video%20Editing%20Mastery%20Dashboard.png" alt="FRAME Studio video editing course dashboard on a phone" />
            </div>
          </div>
          <div className="chk"><span><Dumbbell size={18} strokeWidth={2.2} aria-hidden="true" />Beginner-friendly lessons</span><span><Utensils size={18} strokeWidth={2.2} aria-hidden="true" />Practical editing skills</span><span><Zap size={18} strokeWidth={2.2} aria-hidden="true" />Build your editing portfolio</span></div>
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
              <p style={{ marginTop: 10, color: "var(--navy2)" }}>Follow a clear learning path, practise each skill and build confidence with every project.</p>
              <div className="st">
                { [["01", "START WITH THE BASICS", "Understand the editing workspace, tools and timeline."],
                  ["02", "LEARN CORE EDITING", "Practise cutting clips, arranging sequences and adding transitions."],
                  ["03", "ADD THE FINISHING TOUCHES", "Learn audio cleanup, colour correction, titles and captions."],
                  ["04", "CREATE YOUR OWN PROJECT", "Put your skills together and export a polished video of your own."]].map(([n, t, p]) => (
                  <Step key={n} n={n} title={t} text={p} />
                ))}
              </div>
            </div>
          </div>
        </section>
        <section id="tools">
          <div className="w c">
            <h2>Build skills.<br />One lesson at a time.</h2>
            <p style={{ marginTop: 10, color: "var(--navy2)" }}>Learn the tools and techniques behind engaging, professional-looking videos.</p>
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
                <span className="kick">Skills for every platform</span>
                <h2 style={{ margin: "6px 0 8px", fontSize: "1.8rem" }}>Create videos with confidence.</h2>
                <p style={{ color: "var(--navy2)" }}>Learn to edit for YouTube, Instagram, TikTok and other platforms.</p>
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
            <div><a className="logo" href="#top">FRAME Studio</a><p style={{ marginTop: 8, color: "var(--navy2)" }}>Learn. Practise. Create. Grow.</p></div>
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