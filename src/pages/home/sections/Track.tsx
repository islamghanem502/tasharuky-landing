import type { Track as TrackContent } from '@/types/content'
import Underline from '@/components/brand/Underline'
import WhatsappIcon from '@/components/brand/WhatsappIcon'
import { money } from '@/lib/format'
import { cn } from '@/lib/utils'

type Props = { track: TrackContent; whatsappHref: string }

const dropPath = 'M12 2.5C12 2.5 5 11.5 5 16.5A7 7 0 0 0 19 16.5C19 11.5 12 2.5 12 2.5Z'

// How a donation is followed: an example of the updates a donor gets, next to the latest deliveries.
export default function Track({ track, whatsappHref }: Props) {
  const { sample } = track

  return (
    <section id="track" aria-labelledby="track-title" className="bg-white pb-(--section-y)">
      <div className="wrap">
        <h2 id="track-title" className="font-display text-[clamp(1.7rem,3.2vw,2.6rem)] leading-tight font-bold text-forest">
          {track.title} <Underline className="fill-soil">{track.accent}</Underline>
        </h2>
        <p className="mt-4 max-w-[36em] text-[15px] text-muted sm:text-base">{track.text}</p>

        <div className="mt-8 grid items-start gap-5 lg:mt-10 lg:grid-cols-[1.05fr_1fr] lg:gap-8">
          {/* example updates for one donation; drops mark the stages */}
          <article
            aria-label="مثال على متابعة تبرع"
            className="rounded-[20px] bg-white p-5 shadow-[0_18px_40px_-26px_rgb(7_58_47/0.5)] ring-1 ring-line/80 sm:p-7"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line pb-4">
              <p className="text-sm text-muted">
                رقم التبرع{' '}
                <b className="font-bold text-forest" dir="ltr">
                  {sample.code}
                </b>
              </p>
              <p className="text-sm font-semibold text-ink">
                {sample.project} · {money(sample.amount)}
              </p>
              <span className="basis-full text-xs font-semibold text-rust">مثال على ما يصلك</span>
            </div>

            <ol className="mt-5">
              {sample.steps.map((s, i) => {
                const last = i === sample.steps.length - 1
                return (
                  <li key={s.label} className="relative flex gap-4 pb-6 last:pb-0">
                    {!last && <span aria-hidden="true" className={cn('absolute top-6 right-[9px] bottom-0 w-0.5', s.done ? 'bg-soil/60' : 'bg-line')} />}
                    <svg aria-hidden="true" viewBox="0 0 24 24" className="relative size-5 shrink-0">
                      <path d={dropPath} className={s.done ? 'fill-soil' : 'fill-white stroke-soil'} strokeWidth="2" />
                    </svg>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                        <p className={cn('text-[15px] font-semibold', s.done ? 'text-ink' : 'text-muted')}>{s.label}</p>
                        <p className="text-[13px] text-muted">{s.done ? s.date : 'قريبًا'}</p>
                      </div>
                      {s.note && <p className="mt-0.5 text-[13.5px] text-muted">{s.note}</p>}
                      {/* the delivery step carries its photo */}
                      {i === 2 && (
                        <img
                          src={sample.photo.src}
                          alt={sample.photo.alt}
                          loading="lazy"
                          className="mt-3 aspect-[16/9] w-full max-w-[300px] rounded-xl object-cover"
                        />
                      )}
                    </div>
                  </li>
                )
              })}
            </ol>
          </article>

          {/* public log of the latest deliveries */}
          <div className="rounded-[20px] bg-paper p-5 ring-1 ring-line/70 sm:p-7">
            <h3 className="font-display text-xl font-bold text-forest">آخر التوزيعات</h3>
            <ul className="mt-3">
              {track.log.map((d) => (
                <li key={d.date + d.project} className="grid grid-cols-[4.75rem_1fr_auto] items-baseline gap-x-3 border-b border-line py-3.5 last:border-b-0">
                  <span className="text-[13px] text-muted">{d.date}</span>
                  <span className="min-w-0">
                    <b className="block text-[15px] font-semibold text-ink">{d.project}</b>
                    <span className="text-[13px] text-muted">{d.place}</span>
                  </span>
                  <span className="text-sm font-bold text-forest">{d.amount}</span>
                </li>
              ))}
            </ul>

            <a
              href={whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="mt-4 flex items-center justify-between gap-3 rounded-xl bg-white px-4 py-3 text-[15px] font-semibold text-forest ring-1 ring-line transition-colors hover:ring-forest/30"
            >
              اسأل عن تبرعك على واتساب
              <WhatsappIcon className="size-[22px] text-whatsapp" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
