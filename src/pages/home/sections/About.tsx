import type { AboutContent, Word, WordTone } from '@/types/content'
import PillPattern from '@/components/brand/PillPattern'
import SectionHeading from '@/components/shared/SectionHeading'
import { useTurns } from '@/hooks/useTurns'
import { cn } from '@/lib/utils'

type Props = { about: AboutContent }

const tones: Record<WordTone, string> = {
  gold: 'bg-gold text-ink',
  blue: 'bg-blue text-ivory',
  crimson: 'bg-crimson text-ivory',
}

// Who they are, in the three words of their name: the tall pills of the guide's contents page, with a photo in the disc at
// the foot of each. They open one after the other by themselves, and the disc grows into the photo.
// On phones the pills lie flat, and the open one is as tall as ever, so nothing under them moves.
export default function About({ about }: Props) {
  const { ref, turn, hold, release, pick } = useTurns<HTMLUListElement>(about.words.length, 4.5)

  return (
    <section id="about" aria-labelledby="about-title" className="relative isolate overflow-hidden section-y">
      <PillPattern className="absolute top-0 left-0 -z-10 w-[300px] max-lg:hidden xl:w-[420px] ltr:right-0 ltr:left-auto ltr:-scale-x-100" />

      <div className="wrap">
        <SectionHeading id="about-title" heading={about} className="max-w-2xl" />

        <ul ref={ref} className="@container mt-8 grid gap-2.5 lg:flex lg:h-[340px] lg:gap-4">
          {about.words.map((w, i) => (
            <Pill key={w.id} word={w} open={i === turn} onHover={() => hold(i)} onLeave={release} onPick={() => pick(i)} />
          ))}
        </ul>
      </div>
    </section>
  )
}

type PillProps = { word: Word; open: boolean; onHover: () => void; onLeave: () => void; onPick: () => void }

function Pill({ word: { id, tone, word, text, photo }, open, onHover, onLeave, onPick }: PillProps) {
  return (
    <li
      className={cn(
        'relative overflow-hidden o-corners-32 transition-[height,flex-grow] duration-700 ease-soft has-focus-visible:outline-2 has-focus-visible:outline-offset-4 has-focus-visible:outline-blue',
        'lg:h-full lg:min-w-0 lg:shrink-0 lg:basis-42 lg:o-corners-84 en:lg:basis-46',
        tones[tone],
        open ? 'h-64 lg:grow' : 'h-16 lg:grow-0',
      )}
    >
      <h3
        className={cn(
          'ps-7 text-[22px]/[64px] font-bold max-lg:en:text-lg/[64px] transition-[font-size] duration-700 ease-soft lg:ps-9 lg:pt-8 lg:leading-[1.6] en:lg:ps-8',
          open ? 'lg:text-4xl/[1.6] en:lg:max-xl:text-[28px]/[1.6]' : 'lg:text-2xl/[1.6] en:lg:text-[17px]/[1.6]',
        )}
      >
        {/* the whole pill is the button */}
        <button
          type="button"
          aria-expanded={open}
          aria-controls={`about-${id}`}
          onClick={onPick}
          onMouseEnter={onHover}
          onMouseLeave={onLeave}
          className="cursor-pointer outline-none after:absolute after:inset-0 after:z-10"
        >
          {word}
        </button>
      </h3>
      {/* its width is that of the open pill, so the lines do not move while it opens */}
      <p
        id={`about-${id}`}
        className={cn(
          'w-[54%] ps-7 text-[15px]/[1.75] transition-opacity duration-500 en:leading-normal lg:mt-2 lg:w-[calc((100cqw-23rem)*0.48)] lg:ps-9 lg:text-xl/[1.8] xl:text-2xl/[1.7] en:lg:w-[calc((100cqw-25rem)*0.48)] en:lg:ps-8 en:lg:text-lg/[1.6] en:xl:text-xl/[1.6]',
          open ? 'opacity-100 delay-300' : 'invisible opacity-0',
        )}
      >
        {text}
      </p>
      <img
        src={photo.src}
        alt={photo.alt}
        loading="lazy"
        className={cn(
          'absolute end-0 bottom-0 object-cover o-corners-32 transition-[width,height] duration-700 ease-soft lg:o-corners-84',
          open ? 'h-full w-[42%] lg:w-1/2' : 'size-16 lg:size-42 en:lg:size-46',
        )}
      />
    </li>
  )
}
