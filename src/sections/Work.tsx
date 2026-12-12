import { Icon } from '../components/Icon'
import { SectionHead } from '../components/SectionHead'
import { TechChip } from '../components/TechChip'
import { PROJECTS, type Dict, type Lang } from '../data/content'

export function Work({ t, lang }: { t: Dict; lang: Lang }) {
  return (
    <section id="work">
      <SectionHead num="02" kicker={t.workKicker} title={t.workTitle} />
      {PROJECTS.map(p => (
        <article className="wrow" key={p.num} data-stagger>
          <a className="wshot" href={p.url} target="_blank" rel="noopener">
            <picture>
              <source type="image/avif" srcSet={p.img.replace(/\.webp$/, '-800.avif')} />
              <img src={p.img} alt={p.name[lang]} width={1280} height={800} loading="lazy" decoding="async" />
            </picture>
          </a>
          <div>
            <span className="w-num">
              {p.num} — {p.meta}
            </span>
            <h3 className="w-name">{p.name[lang]}</h3>
            <span className="w-role">{p.role[lang]}</span>
            <p className="w-desc">{p.desc[lang]}</p>
            <div className="w-tags">
              {p.tags.map(tag => (
                <TechChip key={tag.name} icon={tag.icon} label={tag.name} size="lg" />
              ))}
            </div>
            <a className="w-link" href={p.url} target="_blank" rel="noopener">
              <span>{t.visit}</span>
              <Icon name="arrow-up-left" />
            </a>
          </div>
        </article>
      ))}
    </section>
  )
}
