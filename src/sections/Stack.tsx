import { SectionHead } from '../components/SectionHead'
import { STACK_GROUPS, STACK_HEAD } from '../data/tech'
import type { Lang } from '../data/content'

export function Stack({ lang }: { lang: Lang }) {
  return (
    <section id="stack" className="stack-sec">
      <SectionHead num="01" kicker={STACK_HEAD.kicker[lang]} title={STACK_HEAD.title[lang]} brushVariant={2} />
      <p className="sec-note reveal">{STACK_HEAD.note[lang]}</p>
      <div className="stk-groups">
        {STACK_GROUPS.map(g => (
          <div className="stk-g reveal" key={g.key}>
            <h3 className="stk-h">
              <span>{g.label[lang]}</span>
              <b>{String(g.items.length).padStart(2, '0')}</b>
            </h3>
            <div className="stk-tiles" data-stagger>
              {g.items.map(it => (
                <span className="stk" key={it.name} tabIndex={0} role="img" aria-label={it.name}>
                  <img
                    src={`/assets/3d/${it.icon}.webp`}
                    alt=""
                    width={112}
                    height={112}
                    loading="lazy"
                    decoding="async"
                  />
                  <em>{it.name}</em>
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
