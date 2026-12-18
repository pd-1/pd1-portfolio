import { Starfield } from './components/Starfield'
import { profile, projects, skills, works } from './data/portfolio'
import { useReveal } from './hooks/useReveal'
import { useTheme, type Theme } from './hooks/useTheme'

const navItems = [
  { href: '#profile', label: 'Profile' },
  { href: '#skill', label: 'Skill' },
  { href: '#works', label: 'Works' },
  { href: '#contact', label: 'Contact' },
]

const scenes: { value: Theme; label: string }[] = [
  { value: 'cosmic', label: '宇宙深海' },
  { value: 'deep', label: '深海' },
  { value: 'shallow', label: '浅瀬' },
]

function Tags({ tags }: { tags: string[] }) {
  return (
    <ul className="tag-list" aria-label="使用技術">
      {tags.map((tag) => <li key={tag}>{tag}</li>)}
    </ul>
  )
}

function Heading({ title }: { title: string }) {
  return (
    <div className="section-heading reveal">
      <h2>{title}</h2>
      <span aria-hidden="true" />
    </div>
  )
}

export default function App() {
  const { theme, setTheme } = useTheme()
  useReveal()
  const allWorks = [...works, ...projects.map((p) => ({ title: p.title, description: p.description, tags: p.tags }))]

  return (
    <div className="app" id="top">
      <Starfield theme={theme} />
      <div className="nebula nebula-one" aria-hidden="true" />
      <div className="nebula nebula-two" aria-hidden="true" />
      <div className="rays" aria-hidden="true" />

      <header className="site-header">
        <a className="brand" href="#top">
          <img src="./avatar.jpg" alt="" />
          <span>Daiga Nishizaki</span>
        </a>
        <nav aria-label="ページ内ナビゲーション">
          {navItems.map((item) => <a key={item.href} href={item.href}>{item.label}</a>)}
        </nav>
      </header>

      <main>
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-avatar-wrap reveal is-visible">
            <span className="orbit-ring" aria-hidden="true"><i /></span>
            <img src="./avatar.jpg" alt="Daiga Nishizakiのアバター" />
          </div>
          <h1 id="hero-title">Daiga Nishizaki<span>'</span>s Portfolio</h1>
          <p className="hero-role">Server-side Engineer.</p>
          <div className="scene-switch" aria-label="背景シーン">
            {scenes.map((scene) => (
              <button
                key={scene.value}
                type="button"
                className={theme === scene.value ? 'is-active' : ''}
                onClick={() => setTheme(scene.value)}
                aria-pressed={theme === scene.value}
              >
                {scene.label}
              </button>
            ))}
          </div>
          <a className="dive" href="#profile">DIVE DEEPER<span aria-hidden="true">↓</span></a>
        </section>

        <section className="section" id="profile">
          <Heading title="Profile" />
          <div className="profile-layout reveal">
            <img src="./avatar.jpg" alt="Daiga Nishizakiのアバター" />
            <div>
              <h3>自己紹介</h3>
              <p>はじめまして。Daiga Nishizakiと申します。サーバーサイドエンジニア6年目で、Webサービスの開発・運用に携わっています。</p>
              <p>Python、Ruby on Rails、Go、React・TypeScript、AWSを使い、仕様検討・設計から実装、運用保守まで一貫して担当してきました。新規開発のチームリードや、AWSへの移行・運用改善も経験しています。</p>
              <p>GitHubでは pd-1 として活動しています。個人開発で作ったものも、ここに少しずつまとめていきます。</p>
            </div>
          </div>
        </section>

        <section className="section" id="skill">
          <Heading title="Skill" />
          <div className="skill-table reveal">
            {skills.map((skill) => (
              <div className="skill-row" key={skill.name}>
                <h3>{skill.name}</h3>
                <strong>{skill.years}年</strong>
                <p>{skill.note}</p>
              </div>
            ))}
            <div className="skill-row">
              <h3>資格</h3>
              <strong>基本情報技術者</strong>
              <p>2025年取得</p>
            </div>
          </div>
        </section>

        <section className="section" id="works">
          <Heading title="Works" />
          <div className="work-list">
            {allWorks.map((work) => (
              <article className="work-card reveal" key={work.title}>
                <h3>{work.title}</h3>
                <p>{work.description}</p>
                <Tags tags={work.tags} />
              </article>
            ))}
          </div>
        </section>

        <section className="section" id="contact">
          <Heading title="Contact" />
          <p className="contact-text reveal">GitHubはこちらです。</p>
          <a className="github-link reveal" href={profile.githubUrl} target="_blank" rel="noopener noreferrer">
            github.com/pd-1
          </a>
        </section>
      </main>

      <footer className="site-footer">
        <div className="seabed" aria-hidden="true"><i /><i /><i /><i /><i /></div>
        <img src="./avatar.jpg" alt="" />
        <p>Daiga Nishizaki's Portfolio</p>
        <a href={profile.githubUrl} target="_blank" rel="noopener noreferrer">GitHub</a>
      </footer>
    </div>
  )
}
