import { useState, type CSSProperties } from "react";
import { ArrowRight, Check, MapPin } from "lucide-react";

import { BonusPreviewSlider } from "@/components/bonus-preview-slider";
import { CollabRequestForm } from "@/components/collab-request-form";
import { ReviewPackages } from "@/components/review-packages";
import { Button } from "@/components/ui/button";
import { REVIEW_PACKAGES, formatReviewPrice } from "@/lib/review-packages";

/** How a collab runs from first contact to the video going live; mirrors the benefits listed below. */
const COLLAB_STEPS = [
  {
    title: "Pilih paket",
    description: "Tentukan paket review yang cocok, atau ajukan penawaranmu sendiri.",
  },
  {
    title: "Isi formulir, kirim DM",
    description: "Isianmu tersalin otomatis. Tinggal tempel di DM Instagram @nasutionboy.",
  },
  {
    title: "Storyline & syuting",
    description: "Kamu terima PDF arahan shooting per scene, lalu saya datang ke lokasi.",
  },
  {
    title: "Cek draft, lalu tayang",
    description: "Draft video dikirim dulu untuk kamu cek. Tayang setelah disetujui.",
  },
];

const COVERAGE_CITIES = [
  "Bandung",
  "Bogor",
  "Depok",
  "Bekasi",
  "Garut",
  "Sumedang",
  "Cianjur",
  "Sukabumi",
  "Tasikmalaya",
  "Cirebon",
  "Pangandaran",
  "Purwakarta",
];

const COLLAB_FORMATS = [
  {
    title: "Video review TikTok",
    description: "Video pendek yang jujur dan menarik untuk bisnis kamu.",
  },
  {
    title: "Reels Instagram",
    description: "Konten Reels dengan cerita, rasa, dan suasana tempatnya.",
  },
  {
    title: "Instagram Story",
    description: "Liputan langsung saat kunjungan, lengkap dengan tautan.",
  },
  {
    title: "Kunjungan langsung",
    description: "Datang ke lokasi kamu di seluruh Jawa Barat, jumlah orang bisa request.",
  },
];

const COLLAB_BENEFITS = [
  {
    title: "Storyline siap pakai",
    description:
      "Sebelum syuting, brand dapat PDF arahan shooting per scene: hook, dialog, teks layar, sampai caption.",
  },
  {
    title: "Konsep bisa request",
    description:
      "Punya ide atau brief sendiri? Konsep, hook, dan gaya video bisa disesuaikan dengan kebutuhan brand.",
  },
  {
    title: "Video yang bercerita",
    description:
      "Bukan sekadar review. Penonton diajak ikut masuk ke alur usaha kamu, dari awal datang sampai merasakan produknya langsung.",
  },
  {
    title: "Revisi sebelum tayang",
    description: "Draft video dikirim dulu untuk dicek brand. Tayang setelah disetujui.",
  },
  {
    title: "Sesuai brief brand",
    description:
      "Adegan wajib, produk, dan pesan utama dari brief dicek satu per satu sebelum dikirim.",
  },
  {
    title: "Jumlah orang bisa request",
    description:
      "Mau datang sendiri, berdua, atau rame-rame ke lokasi? Banyaknya orang yang ikut syuting bisa disesuaikan dengan kebutuhan brand.",
  },
];

/** Everything about working together: formats, what the brand gets, the request form and the coverage area. */
export function CollabSections({ initialPackage = "" }: { initialPackage?: string }) {
  const [activeBenefit, setActiveBenefit] = useState(0);
  const selectedBenefit = COLLAB_BENEFITS[activeBenefit] ?? COLLAB_BENEFITS[0];

  return (
    <>
        <section id="kolaborasi" className="scroll-mt-6 bg-ink text-ink-foreground" aria-labelledby="collab-title">
          <div className="mx-auto max-w-6xl px-6 py-12 lg:px-8 lg:py-16">
            <p className="text-xs font-semibold uppercase text-bronze">Kerja sama brand</p>
            <div className="mt-3 grid gap-3 md:grid-cols-2 md:items-center md:gap-8">
              <h1 id="collab-title" className="creator-section-heading text-3xl leading-tight sm:text-4xl lg:text-5xl">
                Brand Anda,
                <br />
                <span className="italic text-bronze">cerita berikutnya.</span>
              </h1>
              <div className="md:justify-self-end">
                <p className="max-w-md text-sm leading-6 opacity-75 md:leading-7">
                  Yuk, bikin konten bareng. Saya datang, coba, lalu ceritakan bisnis kamu ke followers
                  dengan cara yang jujur dan menarik. Paket review mulai dari{" "}
                  {formatReviewPrice(REVIEW_PACKAGES[0].price)}.
                </p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <Button asChild variant="bronze" size="hero">
                    <a href="#paket">
                      Lihat paket <ArrowRight />
                    </a>
                  </Button>
                  <Button asChild variant="heroOutline" size="hero">
                    <a href="#formulir">
                      Isi formulir <ArrowRight />
                    </a>
                  </Button>
                </div>
              </div>
            </div>

            <h2 className="sr-only">Format kerja sama</h2>
            <ul className="creator-slider mt-7 md:grid md:grid-cols-2 md:gap-4 lg:mt-9 lg:grid-cols-4">
              {COLLAB_FORMATS.map((item, i) => (
                <li
                  key={item.title}
                  style={{ "--creator-delay": `${i * 80}ms` } as CSSProperties}
                  className="creator-slide creator-reveal creator-collab-tile basis-[70%] rounded-xl p-4 sm:basis-[40%] sm:p-5 lg:basis-auto"
                >
                  <h3 className="text-lg leading-snug sm:text-2xl">{item.title}</h3>
                  <p className="mt-1.5 text-xs leading-5 opacity-70 sm:mt-2 sm:leading-6">
                    {item.description}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Same package boxes and bonus previews as the home page, so the offer reads identically on both. */}
        <div id="paket" className="scroll-mt-6">
          <ReviewPackages className="pt-10 lg:pt-14" />
        </div>
        <BonusPreviewSlider className="py-10 lg:py-14" />

        <section className="mx-auto w-full max-w-6xl px-6 pb-10 lg:px-8 lg:pb-14" aria-labelledby="steps-title">
          <p className="text-xs font-semibold uppercase text-primary">Alur kerja sama</p>
          <h2 id="steps-title" className="creator-section-heading mt-2 text-xl leading-tight sm:text-2xl">
            Empat langkah, <span className="italic text-primary">sampai tayang.</span>
          </h2>
          <ol className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {COLLAB_STEPS.map((step, i) => (
              <li
                key={step.title}
                style={{ "--creator-delay": `${i * 70}ms` } as CSSProperties}
                className="creator-reveal creator-benefit-card flex gap-4 rounded-xl p-4 lg:flex-col lg:gap-3 lg:p-5"
              >
                <span
                  className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-primary font-logo text-lg font-bold text-primary-foreground"
                  aria-hidden="true"
                >
                  {i + 1}
                </span>
                <div className="min-w-0">
                  <h3 className="font-sans text-sm font-semibold">{step.title}</h3>
                  <p className="mt-1.5 text-xs leading-6 text-muted-foreground">{step.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="bg-secondary/60" aria-labelledby="benefit-title">
          <div className="mx-auto max-w-6xl px-6 py-10 lg:px-8 lg:py-12">
            <p className="text-xs font-semibold uppercase text-primary">Keunggulan kerja sama</p>
            <h2 id="benefit-title" className="creator-section-heading mt-2 text-xl leading-tight sm:text-2xl">
              Yang kamu dapat{" "}
              <span className="italic text-primary">saat kerja sama.</span>
            </h2>

            <div className="mt-5 md:hidden">
              <div role="tablist" aria-label="Keunggulan kerja sama" className="flex flex-wrap gap-2">
                {COLLAB_BENEFITS.map((item, idx) => (
                  <button
                    key={item.title}
                    type="button"
                    role="tab"
                    aria-selected={activeBenefit === idx}
                    onClick={() => setActiveBenefit(idx)}
                    className="creator-benefit-pill inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium"
                  >
                    <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    {item.title}
                  </button>
                ))}
              </div>
              {selectedBenefit && (
                <div
                  key={selectedBenefit.title}
                  role="tabpanel"
                  className="creator-benefit-panel mt-3 rounded-xl p-4"
                >
                  <p className="text-sm font-semibold text-primary">{selectedBenefit.title}</p>
                  <p className="mt-1.5 text-xs leading-6 text-muted-foreground">{selectedBenefit.description}</p>
                </div>
              )}
            </div>

            <ul className="mt-6 hidden gap-3 md:grid md:grid-cols-3">
              {COLLAB_BENEFITS.map((item, i) => (
                <li
                  key={item.title}
                  style={{ "--creator-delay": `${i * 65}ms` } as CSSProperties}
                  className="creator-reveal creator-benefit-card flex gap-3 rounded-xl p-4"
                >
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-semibold">{item.title}</p>
                    <p className="mt-1.5 text-xs leading-6 text-muted-foreground">{item.description}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="formulir" className="scroll-mt-6 bg-ink text-ink-foreground" aria-labelledby="collab-form-title">
          <div className="mx-auto max-w-6xl px-6 py-12 lg:px-8 lg:py-16">
            <div className="grid gap-6 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-10">
              <div className="creator-reveal">
                <p id="collab-form-title" className="font-display text-2xl italic sm:text-3xl">Mulai dari ngobrol dulu.</p>
                <p className="mt-3 max-w-sm text-sm leading-6 opacity-70">
                  Pilih paket review atau ajukan penawaran kerja sama lainnya. Isi formulirnya,
                  lalu tempel teks yang tersalin di DM Instagram @nasutionboy. Tambahkan detail
                  penawaranmu sebelum dikirim.
                </p>
              </div>
              <div className="creator-reveal min-w-0" style={{ "--creator-delay": "120ms" } as CSSProperties}>
                <CollabRequestForm initialPackage={initialPackage} />
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto grid max-w-6xl gap-6 px-6 py-12 md:grid-cols-[1fr_1.5fr] md:items-center lg:gap-12 lg:px-8 lg:py-16" aria-labelledby="area-title">
          <div>
            <p className="flex items-center gap-2 text-xs font-semibold uppercase text-primary"><MapPin className="h-4 w-4" aria-hidden="true" /> Wilayah liputan</p>
            <h2 id="area-title" className="creator-section-heading mt-2 text-2xl leading-tight sm:text-3xl">
              Jawa Barat,
              <br />
              <span className="italic text-primary">lebih dekat.</span>
            </h2>
            <p className="mt-3 max-w-xs text-sm leading-6 text-muted-foreground">
              Dari pusat kota sampai sudut yang belum banyak diceritakan.
            </p>
          </div>

          <ul className="grid grid-cols-3 gap-x-3 gap-y-1 sm:gap-x-5 lg:grid-cols-4" aria-label="Daerah liputan di Jawa Barat">
            {COVERAGE_CITIES.map((city, i) => (
              <li
                key={city}
                style={{ "--creator-delay": `${i * 45}ms` } as CSSProperties}
                className="creator-reveal creator-city flex min-w-0 items-center gap-2 border-b border-border py-3"
              >
                <span className="creator-city-dot h-1.5 w-1.5 shrink-0 rounded-full bg-primary/60" aria-hidden="true" />
                <span className="min-w-0 break-words text-xs font-medium text-foreground sm:text-sm">{city}</span>
              </li>
            ))}
          </ul>
        </section>
    </>
  );
}
