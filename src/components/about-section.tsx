import type { CSSProperties } from "react";
import { ArrowUpRight, Handshake, Palette, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import aboutPhoto from "@/assets/local/gallery/DSrxELIjyX3-7.webp";
import { BRAND_COUNT, CAREER_START_YEAR, TEAM_SIZE, yearsOfExperience } from "@/lib/experience";

const EXPERTISE = [
  {
    icon: Palette,
    title: "Branding",
    description: "Membangun citra usaha yang jelas, konsisten, dan mudah diingat.",
  },
  {
    icon: TrendingUp,
    title: "Marketing",
    description: "Menyusun cara promosi yang tepat sasaran, bukan sekadar ramai.",
  },
  {
    icon: Handshake,
    title: "Kerja sama",
    description: "Bersama tim, mendampingi usahamu dari ide awal sampai hasilnya terasa.",
  },
];

export function AboutSection({ contactUrl }: { contactUrl: string }) {
  const years = yearsOfExperience();

  return (
    <section id="tentang" className="scroll-mt-6 bg-ink text-ink-foreground" aria-labelledby="about-title">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-14 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] md:items-center md:gap-x-8 md:gap-y-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-x-14 lg:gap-y-8 lg:px-8 lg:py-20">
        <figure className="creator-reveal relative mx-auto w-full max-w-sm md:max-w-none lg:row-span-2">
          <div className="absolute -inset-3 -rotate-2 rounded-3xl border border-bronze/40" aria-hidden="true" />
          <img
            src={aboutPhoto}
            alt="Nasution Boy duduk di meja penuh hidangan"
            width={512}
            height={640}
            loading="lazy"
            className="relative aspect-[4/5] w-full rounded-3xl object-cover shadow-2xl"
          />
          <figcaption className="absolute -bottom-5 left-5 rounded-full bg-bronze px-4 py-2 text-xs font-semibold text-ink shadow-lg">
            Content creator · {years} tahun
          </figcaption>
        </figure>
        <div>
          <p className="text-xs font-semibold uppercase text-bronze">Tentang saya</p>
          <h2 id="about-title" className="creator-section-heading mt-2 text-2xl leading-tight sm:text-4xl">
            Lebih dari sekadar <span className="italic text-bronze">content creator.</span>
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-7 opacity-85 sm:text-base">
            Sejak {CAREER_START_YEAR}, saya tidak hanya membuat konten. Saya mendalami ilmu bisnis dan branding, dengan
            fokus khusus pada marketing, agar setiap karya bukan hanya enak ditonton, tetapi juga membawa hasil nyata
            bagi usaha.
          </p>
          <p className="mt-3 max-w-xl text-sm leading-7 opacity-85 sm:text-base">
            Punya usaha yang ingin lebih dikenal? Mari bekerja sama. Saya tidak bekerja sendiri: ada lebih dari{" "}
            {TEAM_SIZE} anggota tim yang siap membantu usahamu tampil lebih baik dan lebih dipercaya.
          </p>
          <Button asChild variant="bronze" size="hero" className="mt-6">
            <a href={contactUrl} target="_blank" rel="noreferrer">
              Ngobrol soal usahamu <ArrowUpRight />
            </a>
          </Button>
        </div>

        {/* Tablet: full-width card under photo + text; desktop: second row of the text column. */}
        <div className="creator-reveal rounded-2xl md:col-span-2 lg:col-span-1 lg:col-start-2 border border-ink-foreground/15 bg-ink-foreground/5 p-5 sm:p-7">
          <dl className="grid grid-cols-3 gap-3 sm:gap-4">
            <div>
              <dd className="font-display text-[clamp(2.25rem,11vw,3rem)] leading-none text-bronze sm:text-6xl">{years}</dd>
              <dt className="mt-2 text-xs leading-4 sm:text-sm sm:leading-5">
                <span className="block font-semibold">tahun pengalaman</span>
                <span className="block opacity-70">{CAREER_START_YEAR} – sekarang</span>
              </dt>
            </div>
            <div className="border-l border-ink-foreground/15 pl-3 sm:pl-4">
              <dd className="font-display text-[clamp(2.25rem,11vw,3rem)] leading-none text-bronze sm:text-6xl">{TEAM_SIZE}+</dd>
              <dt className="mt-2 text-xs leading-4 sm:text-sm sm:leading-5">
                <span className="block font-semibold">anggota tim</span>
                <span className="block opacity-70">siap bantu usahamu</span>
              </dt>
            </div>
            <div className="border-l border-ink-foreground/15 pl-3 sm:pl-4">
              <dd className="font-display text-[clamp(2.25rem,11vw,3rem)] leading-none text-bronze sm:text-6xl">{BRAND_COUNT}+</dd>
              <dt className="mt-2 text-xs leading-4 sm:text-sm sm:leading-5">
                <span className="block font-semibold">brand</span>
                <span className="block opacity-70">sudah bekerja sama</span>
              </dt>
            </div>
          </dl>
          <ul className="mt-6 divide-y divide-ink-foreground/15 border-t border-ink-foreground/15 md:max-lg:grid md:max-lg:grid-cols-3 md:max-lg:gap-6 md:max-lg:divide-y-0 md:max-lg:pt-6">
            {EXPERTISE.map((item, i) => (
              <li
                key={item.title}
                style={{ "--creator-delay": `${i * 80}ms` } as CSSProperties}
                className="creator-reveal creator-expertise-item flex items-start gap-4 py-4 last:pb-0 md:max-lg:flex-col md:max-lg:gap-3 md:max-lg:py-0"
              >
                <span
                  className="creator-expertise-icon grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-linear-to-br from-bronze to-bronze/60 text-ink shadow-lg shadow-bronze/20"
                  aria-hidden="true"
                >
                  <item.icon className="creator-expertise-glyph h-5 w-5" strokeWidth={2.25} />
                </span>
                <div>
                  <h3 className="font-sans text-sm font-semibold sm:text-base">{item.title}</h3>
                  <p className="mt-0.5 text-sm leading-6 opacity-75">{item.description}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
