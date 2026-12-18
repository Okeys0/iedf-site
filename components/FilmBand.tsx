import { AccentLine } from "@/lib/accent";
import { SectionHeading } from "@/components/SectionHeading";
import { FilmPlayer } from "@/components/FilmPlayer";

export type FilmCard = {
  id: string;
  title: string;
  caption: string;
};

export function FilmBand({
  eyebrow,
  title,
  accent,
  subline,
  films,
  playLabel,
}: {
  eyebrow: string;
  title: string;
  accent: string;
  subline?: string;
  films: FilmCard[];
  playLabel: string;
}) {
  const scrolling = films.length > 2;

  return (
    <section className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
      <SectionHeading
        eyebrow={eyebrow}
        title={<AccentLine text={title} accent={accent} />}
        subline={subline}
      />
      <div
        className={
          scrolling
            ? "mt-10 flex gap-4 overflow-x-auto pb-3 snap-x snap-mandatory lg:grid lg:grid-cols-4 lg:overflow-visible"
            : films.length === 1
              ? "mt-10 flex justify-center"
              : "mx-auto mt-10 grid max-w-3xl grid-cols-1 justify-items-center gap-8 sm:grid-cols-2"
        }
      >
        {films.map((film, index) => (
          <div
            key={film.id}
            className={
              scrolling
                ? "w-[72vw] max-w-[280px] shrink-0 snap-start lg:w-auto lg:max-w-none"
                : "w-full max-w-[280px]"
            }
          >
            <FilmPlayer
              id={film.id}
              title={film.title}
              caption={film.caption}
              playLabel={playLabel}
              featured={index === 0}
            />
          </div>
        ))}
      </div>
    </section>
  );
}
