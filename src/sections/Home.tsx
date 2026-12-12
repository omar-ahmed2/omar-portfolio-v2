import { Brush, Mark } from '../components/Brush'
import { Icon } from '../components/Icon'
import { Marquee } from '../components/Marquee'
import { MINI_ROWS, type Dict, type Lang } from '../data/content'
import { TechChip } from '../components/TechChip'
import { HIGHLIGHTS, STACK_GROUPS } from '../data/tech'

/** Hero A (default): cut-out portrait centred, one very large word behind it, floating cards around. */
function HeroCut({ t, lang, opt }: { t: Dict; lang: Lang; opt: string }) {
  const photo = opt === '1' ? 'fade' : opt === '3' ? 'scene' : 'grade'
  return (
    <div className="hc" data-opt={opt}>
      <p className="eyebrow hc-eyebrow">{t.eyebrow}</p>

      <div className="hc-word" aria-hidden="true">
        <span className="hc-w1">{t.name1}</span>
        <span className="hc-w2">{t.name2}</span>
      </div>

      <div className="hc-photo">
        <span className="hc-photo-in">
          {photo === 'fade' ? (
            <picture>
              <source
                type="image/avif"
                srcSet="/assets/portrait/omar-fade-440.avif 440w, /assets/portrait/omar-fade-660.avif 660w, /assets/portrait/omar-fade-881.avif 881w"
                sizes="(max-width:960px) 240px, 440px"
              />
              <source
                type="image/webp"
                srcSet="/assets/portrait/omar-fade-440.webp 440w, /assets/portrait/omar-fade-660.webp 660w, /assets/portrait/omar-fade-881.webp 881w"
                sizes="(max-width:960px) 240px, 440px"
              />
              <img
                src="/assets/portrait/omar-fade-660.webp"
                alt={t.footerName}
                width={881}
                height={1404}
                {...{ fetchpriority: 'high' }}
                decoding="async"
              />
            </picture>
          ) : (
            <img src={`/assets/omar-${photo}.webp`} alt={t.footerName} width={881} height={1404} loading="lazy" decoding="async" />
          )}
          {opt === '3' && <i className="hc-scene" aria-hidden="true" />}
        </span>
      </div>

      <div className="hc-left">
        <h1 className="hc-sr">
          {t.name1} {t.name2}
        </h1>
        <p className="hero-sub">
          {t.subPre} <b>{t.subBold}</b> {t.subMid} <Mark>{t.subMark}</Mark> {t.subPost}
        </p>
        <div className="hero-cta">
          <a className="btn solid pill" href="#work">
            {t.cta1}
            <Icon name="arrow-up-left" />
          </a>
          <a className="btn ghost" href="#contact">
            {t.cta2}
          </a>
        </div>
      </div>

      <div className="hc-side">
        <span className="fcard fcard-avail">
          <span className="dot" />
          {t.marquee[0]}
        </span>
        <div className="fcard fcard-stack">
          {STACK_GROUPS[0].items.slice(0, 3).concat(STACK_GROUPS[1].items.slice(0, 1)).map(s => (
            <TechChip key={s.name} icon={s.icon} label={s.name} size="sm" />
          ))}
        </div>
        <div className="fcard fcard-stat">
          <b>{HIGHLIGHTS[1].value}</b>
          <span>{HIGHLIGHTS[1].label[lang]}</span>
        </div>
      </div>
    </div>
  )
}

/** Hero B (?hero=type): the typographic hero we already had. */
function HeroType({ t, lang }: { t: Dict; lang: Lang }) {
  return (
    <div className="hero">
      <span className="ast" style={{ top: '14%', insetInlineEnd: '6%', fontSize: 90 }}>
        ✳
      </span>
      <span className="orb o1" style={{ top: '22%', insetInlineStart: '8%' }} />
      <span className="orb o2" style={{ bottom: '18%', insetInlineEnd: '14%' }} />
      <p className="eyebrow">{t.eyebrow}</p>
      <h1 className="hero-name">
        <span>{t.name1}</span>{' '}
        <span className="hl">
          <span>{t.name2}</span>
          <Brush />
        </span>
      </h1>
      <p className="hero-sub">
        {t.subPre} <b>{t.subBold}</b> {t.subMid} <Mark>{t.subMark}</Mark> {t.subPost}
      </p>
      <div className="hero-cta">
        <a className="btn solid pill" href="#work">
          {t.cta1}
          <Icon name="arrow-up-left" />
        </a>
        <a className="btn ghost" href="#contact">
          {t.cta2}
        </a>
      </div>
    </div>
  )
}

export function Home({ t, lang, query }: { t: Dict; lang: Lang; query: URLSearchParams }) {
  const hero = query.get('hero')
  return (
    <section id="home">
      {hero === 'type' ? <HeroType t={t} lang={lang} /> : <HeroCut t={t} lang={lang} opt={query.get('opt') || '1'} />}
      <Marquee items={t.marquee} />

      <div className="strip statbar reveal" data-stagger>
        {HIGHLIGHTS.map(s => (
          <div className="stat-cell" key={s.value}>
            <span className="stat-num" lang="en">{s.value}</span>
            <span className="stat-lbl">{s.label[lang]}</span>
          </div>
        ))}
      </div>

      <div className="strip reveal">
        <p className="role-line">
          <span className="at">{t.roleLabel}</span>
          <br />
          {lang === 'ar' ? 'شريك مؤسس ومدير تقني' : 'Co-Founder & CTO'} <span className="at">@</span> <a className="lime" href="https://elkawera.com/" target="_blank" rel="noopener">ELKAWERA</a>
        </p>
        <p className="stat-txt">{t.roleDesc}</p>
      </div>

      <div className="strip reveal">
        <p className="stack-cap">{t.expCap}</p>
        <div data-stagger>
          {MINI_ROWS.map((r, i) => (
            <div className="mini-row" key={i}>
              <span className="mini-ico">
                <Icon name={r.icon} />
              </span>
              <div className="mini-main">
                <b>{r.title[lang]}</b>
                <span>{r.sub[lang]}</span>
              </div>
              <span className="mini-when">{r.when[lang]}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
