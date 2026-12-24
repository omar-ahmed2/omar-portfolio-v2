import { Icon } from '../components/Icon'
import { SectionHead } from '../components/SectionHead'
import { TechChip } from '../components/TechChip'
import { PROJECTS, type Dict, type Lang } from '../data/content'

export function Work({ t, lang }: { t: Dict; lang: Lang }) {
  const featured = PROJECTS.filter(p => p.featured)
  const more = PROJECTS.filter(p => !p.featured)
  return (
    <section id="work">
      <SectionHead num="02" kicker={t.workKicker} title={t.workTitle} />
      {featured.map(p => (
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

      <div className="wmore">
        <div className="wmore-head reveal">
          <p className="wmore-kick">{t.moreKicker}</p>
          <h3 className="wmore-title">{t.moreTitle}</h3>
        </div>
        <div className="wgrid" data-stagger>
          {more.map(p => (
            <a className="wcard" key={p.num} href={p.url} target="_blank" rel="noopener">
              <div className="wcard-shot">
                <picture>
                  <source type="image/avif" srcSet={p.img.replace(/\.webp$/, '-800.avif')} />
                  <img src={p.img} alt={p.name[lang]} width={1280} height={800} loading="lazy" decoding="async" />
                </picture>
              </div>
              <div className="wcard-body">
                <span className="wcard-role">{p.role[lang]}</span>
                <h4 className="wcard-name">{p.name[lang]}</h4>
                <p className="wcard-desc">{p.desc[lang]}</p>
                <div className="w-tags">
                  {p.tags.map(tag => (
                    <TechChip key={tag.name} icon={tag.icon} label={tag.name} />
                  ))}
                </div>
                <span className="wcard-go">
                  <span>{t.visit}</span>
                  <Icon name="arrow-up-left" />
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
