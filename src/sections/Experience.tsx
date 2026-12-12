import { Icon } from '../components/Icon'
import { SectionHead } from '../components/SectionHead'
import { TechChip } from '../components/TechChip'
import { AWARDS, EDU, XP, type Dict, type Lang, type EaRow } from '../data/content'
import { XP_TAGS } from '../data/tech'

function EaBlock({ icon, title, rows, lang }: { icon: string; title: string; rows: EaRow[]; lang: Lang }) {
  return (
    <div className="ea reveal">
      <h3>
        <Icon name={icon} />
        <span>{title}</span>
      </h3>
      {rows.map((r, i) => (
        <div className="ea-row" key={i}>
          <span className="yr">{r.year[lang]}</span>
          <b>{r.url ? <a href={r.url} target="_blank" rel="noopener">{r.title[lang]}</a> : r.title[lang]}</b>
          <span>{r.sub[lang]}</span>
        </div>
      ))}
    </div>
  )
}

export function Experience({ t, lang }: { t: Dict; lang: Lang }) {
  return (
    <section id="experience">
      <SectionHead num="03" kicker={t.expKicker} title={t.expTitle} brushVariant={1} />
      {XP.map(x => (
        <div className="xrow" key={x.co} data-stagger>
          <span className="x-ico">
            <Icon name={x.icon} />
          </span>
          <div>
            <div className="x-co"><a href={x.url} target="_blank" rel="noopener">{x.co}</a></div>
            <div className="x-role">{x.role[lang]}</div>
            <p className="x-desc">{x.desc[lang]}</p>
            <div className="w-tags">
              {(XP_TAGS[x.co] ?? []).map(tag => (
                <TechChip key={tag.name} icon={tag.icon} label={tag.name} size="lg" />
              ))}
            </div>
          </div>
          <span className="x-when">{x.whenBold ? <b>{x.when[lang]}</b> : x.when[lang]}</span>
        </div>
      ))}
      <div className="edu-awards">
        <EaBlock icon="graduation-cap" title={t.eduH} rows={EDU} lang={lang} />
        <EaBlock icon="award" title={t.awH} rows={AWARDS} lang={lang} />
      </div>
    </section>
  )
}
