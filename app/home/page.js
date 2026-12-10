import Link from 'next/link';

const sections = [
  {
    href: '/games',
    title: 'Games',
    note: 'Bubbles, Clouds and Wordtris, with random items and a rising speed.',
    cta: 'Open games',
  },
  {
    href: '/speed-test',
    title: 'Timed Speed Test',
    note: 'Choose from 10 long Amharic passages and type against the clock.',
    cta: 'Open speed test',
  },
  {
    href: '/typing-lesson.html',
    title: 'Typing lessons',
    note: 'Nine stages from single letters to paragraphs.',
    cta: 'Open lessons',
  },
  {
    href: '/',
    title: 'Course map',
    note: 'See every stage and lesson in one place.',
    cta: 'Open course map',
  },
];

export default function HomePage() {
  return (
    <main className="flex-1 max-w-[1200px] w-full mx-auto px-gutter-lg py-gutter-xl flex flex-col gap-gutter-xl">
      <section className="flex flex-col gap-2">
        <h1 className="font-headline text-display-lg text-light-on-surface">FidelType</h1>
        <p className="font-body text-body-lg text-light-on-surface-variant max-w-[640px]">
          Learn to type Amharic with the GeezIME key map: lessons, games and timed speed tests.
        </p>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
        {sections.map(function (s) {
          return (
            <Link
              key={s.title}
              href={s.href}
              className="group bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-md hover:border-light-primary transition-colors duration-keystroke"
            >
              <div className="flex flex-col gap-1">
                <h2 className="font-headline text-title-lg text-light-on-surface">{s.title}</h2>
                <p className="font-body text-body-md text-light-on-surface-variant">{s.note}</p>
              </div>
              <span className="mt-auto inline-flex items-center gap-1 font-body text-label-lg text-light-primary">
                {s.cta}
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  arrow_forward
                </span>
              </span>
            </Link>
          );
        })}
      </section>
    </main>
  );
}
