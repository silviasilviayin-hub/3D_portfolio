import "./index.css";

const projects = [
  {
    number: "01",
    type: "CREATOR STRATEGY · MUSIC",
    title: "潜力音乐人扶持计划",
    description: "从低曝光作品中发现值得被听见的声音，建立人工挖掘、筛选、扶持与数据追踪机制。",
    result: "把分散的人工发现经验，沉淀成可复用的内容筛选 SOP。",
    className: "artwork-lilac",
    mark: "DISCOVER\nNEW VOICES",
  },
  {
    number: "02",
    type: "0 TO 1 · PRODUCT & CONTENT",
    title: "Beat 交易专区",
    description: "从海外成熟平台研究出发，完成专区规划、内容整合、质量筛选、活动运营与站外引流。",
    result: "上线约 6 个月后，诞生单笔成交额超过 20,000 元的交易。",
    className: "artwork-orange",
    mark: "MAKE\nSOMETHING\nMOVE",
  },
  {
    number: "03",
    type: "PRODUCT OPERATION · ENGAGEMENT",
    title: "让歌曲弹幕重新被看见",
    description: "围绕音乐人与听众的互动场景，推动创作者中心底部入口升级，优化歌曲弹幕触达。",
    result: "功能升级后，日点击率提升约 5%。",
    className: "artwork-green",
    mark: "LISTEN\nCLOSER",
  },
  {
    number: "04",
    type: "CAMPAIGN · CREATOR COMMUNITY",
    title: "网易云音乐人年度报告",
    description: "围绕「因乐不凡，因为有你」策划年度内容体验，用 MBTI 创作者人格分享机制激发传播。",
    result: "话题上线一周阅读量超过 10 万。",
    className: "artwork-blue",
    mark: "MADE OF\nMUSIC",
  },
];

function ProjectCard({ project }) {
  return (
    <article className="project-card">
      <div className={`project-artwork ${project.className}`}>
        <span className="artwork-index">SELECTED WORK / {project.number}</span>
        <span className="artwork-mark">{project.mark.split("\n").map((line) => <span key={line}>{line}</span>)}</span>
        <span className="artwork-orbit" />
        <span className="artwork-caption">A STUDY IN CULTURE & CONNECTION</span>
      </div>
      <div className="project-copy">
        <div className="project-meta">{project.type}</div>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <div className="project-result"><span>OUTCOME</span>{project.result}</div>
      </div>
    </article>
  );
}

export default function App() {
  return (
    <div className="portfolio-shell">
      <header className="site-header">
        <a className="wordmark" href="#top">SY<span>✳</span></a>
        <nav aria-label="Main navigation">
          <a href="#work">WORK</a>
          <a href="#about">ABOUT</a>
          <a href="#contact">CONTACT</a>
        </nav>
        <a className="availability" href="mailto:hello@example.com"><i /> OPEN TO OPPORTUNITIES</a>
      </header>

      <main id="top">
        <section className="hero section-wrap">
          <div className="hero-kicker"><span>INDEPENDENT THINKER</span><span>BASED BETWEEN CULTURE & CURIOSITY</span></div>
          <h1>I make things<br /><em>mean</em> something<span className="hero-period">.</span></h1>
          <div className="hero-bottom">
            <p className="hero-intro">Hi, I’m Sirui. A creative operator working across music, creators, content and digital experiences.</p>
            <a className="scroll-cue" href="#work"><span>SCROLL TO EXPLORE</span><b>↓</b></a>
          </div>
          <div className="hero-stamp" aria-hidden="true">CURIOUS<br />BY NATURE<br /><span>✳</span></div>
        </section>

        <section className="intro-strip">
          <div className="section-wrap strip-inner">
            <span>STRATEGY</span><b>✳</b><span>STORYTELLING</span><b>✳</b><span>COMMUNITY</span><b>✳</b><span>CREATIVE CULTURE</span>
          </div>
        </section>

        <section className="work-section section-wrap" id="work">
          <div className="section-heading">
            <div><span className="eyebrow">A FEW THINGS I’VE MADE HAPPEN</span><h2>Selected works<span>.</span></h2></div>
            <p>Ideas are nice.<br />Making them work is better.</p>
          </div>
          <div className="project-list">
            {projects.map((project) => <ProjectCard key={project.number} project={project} />)}
          </div>
        </section>

        <section className="about-section" id="about">
          <div className="section-wrap about-grid">
            <div className="about-label"><span className="eyebrow">A LITTLE ABOUT ME</span><span className="about-spark">✳</span></div>
            <div className="about-content">
              <h2>Part strategist,<br />part storyteller,<br /><em>always a listener.</em></h2>
              <p>I spent three years working in music platform operations, helping creators find their audience and turning ideas into experiences people want to take part in.</p>
              <p>I’m interested in the space where culture, content and product meet. Outside work, you’ll probably find me collecting references, drawing, or falling down a fashion archive rabbit hole.</p>
              <div className="skill-line"><span>WHAT I BRING</span><p>Content strategy / Creator operations / User growth / Campaign planning / Product collaboration / Editorial thinking</p></div>
            </div>
          </div>
        </section>

        <section className="contact-section section-wrap" id="contact">
          <span className="eyebrow">HAVE A GOOD ONE IN MIND?</span>
          <h2>Let’s make<br /><em>it happen.</em></h2>
          <a className="contact-link" href="mailto:hello@example.com">SAY HELLO <span>↗</span></a>
          <div className="contact-foot"><span>BUILT WITH CURIOSITY</span><span>© 2026 SIRUI YIN</span><a href="#top">BACK TO TOP ↑</a></div>
        </section>
      </main>
    </div>
  );
}
