import { useState } from "react";
import { ArrowUpRight, Check, Copy, Send } from "lucide-react";

import { Button } from "@/components/ui/button";
import { REVIEW_OTHER_OFFER, REVIEW_PACKAGES, reviewPackageChoice } from "@/lib/review-packages";
import {
  buildCollabMessage,
  copyToClipboard,
  type CollabFormValues,
} from "@/lib/collab-message";

const IG_DM_URL = "https://ig.me/m/nasutionboy";

type FieldErrors = Partial<Record<keyof CollabFormValues, string>>;

const PACKAGE_CHOICES = [...REVIEW_PACKAGES.map(reviewPackageChoice), REVIEW_OTHER_OFFER];

function emptyValues(paket = ""): CollabFormValues {
  return {
    nama: "",
    usaha: "",
    kota: "",
    kontak: "",
    paket,
  };
}

function validate(values: CollabFormValues): FieldErrors {
  const errors: FieldErrors = {};
  if (!values.nama.trim()) errors.nama = "Isi nama kamu dulu ya.";
  if (!values.usaha.trim()) errors.usaha = "Isi nama usaha atau brand kamu.";
  if (!values.kota.trim()) errors.kota = "Isi kota atau lokasi usaha kamu.";
  return errors;
}

/** `initialPackage` is the choice a "Pilih paket ini" button arrived with; the visitor can still change it. */
export function CollabRequestForm({ initialPackage = "" }: { initialPackage?: string }) {
  const [values, setValues] = useState<CollabFormValues>(() => emptyValues(initialPackage));
  // Arriving from another package button while the form is already open switches the choice.
  const [seenPackage, setSeenPackage] = useState(initialPackage);
  if (seenPackage !== initialPackage) {
    setSeenPackage(initialPackage);
    setValues((current) => ({ ...current, paket: initialPackage }));
  }
  const [errors, setErrors] = useState<FieldErrors>({});
  const [sentMessage, setSentMessage] = useState("");
  const [copied, setCopied] = useState(false);

  function update<K extends keyof CollabFormValues>(key: K, value: string) {
    setValues((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
  }

  async function handleCopy(text: string) {
    setCopied(await copyToClipboard(text));
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const message = buildCollabMessage(values);
    setSentMessage(message);
    setCopied(await copyToClipboard(message));
    window.open(IG_DM_URL, "_blank", "noopener,noreferrer");
  }

  if (sentMessage) {
    return (
      <div className="creator-collab-panel rounded-xl p-5 sm:p-6">
        <p className="flex items-center gap-2 text-sm font-semibold text-bronze">
          <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
          {copied
            ? "Teks sudah tersalin — DM Instagram terbuka."
            : "DM Instagram terbuka — salin teksnya dulu."}
        </p>
        <p className="mt-2 text-xs leading-6 opacity-80">
          Tempel di kolom chat, lalu kirim. Kalau belum kebagian, ketuk tombol di bawah.
        </p>
        <pre className="creator-collab-output mt-4 whitespace-pre-wrap rounded-lg p-4 font-sans text-xs leading-6">
          {sentMessage}
        </pre>
        <div className="mt-4 flex flex-wrap gap-2.5">
          <Button type="button" variant="bronze" size="hero" onClick={() => void handleCopy(sentMessage)}>
            <Copy /> Salin teks <ArrowUpRight />
          </Button>
          <Button asChild variant="heroOutline" size="hero">
            <a href={IG_DM_URL} target="_blank" rel="noreferrer">
              <Send /> Buka DM Instagram <ArrowUpRight />
            </a>
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="hero"
            className="text-ink-foreground hover:bg-ink-foreground/10 hover:text-ink-foreground"
            onClick={() => {
              setSentMessage("");
              setCopied(false);
              setValues(emptyValues());
            }}
          >
            Isi ulang
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form className="creator-collab-form grid gap-3.5 sm:grid-cols-2" onSubmit={(event) => void handleSubmit(event)} noValidate>
      <div className="grid gap-1.5 sm:col-span-2">
        <label className="creator-field-label" htmlFor="collab-paket">
          Paket yang diminati <span className="font-normal opacity-80">(opsional)</span>
        </label>
        <select
          id="collab-paket"
          className="creator-field"
          value={values.paket}
          onChange={(event) => update("paket", event.target.value)}
        >
          <option value="">Belum tahu, mau tanya dulu</option>
          {PACKAGE_CHOICES.map((choice) => (
            <option key={choice} value={choice}>
              {choice}
            </option>
          ))}
        </select>
      </div>

      <div className="grid gap-1.5">
        <label className="creator-field-label" htmlFor="collab-nama">
          Nama kamu
        </label>
        <input
          id="collab-nama"
          className="creator-field"
          value={values.nama}
          onChange={(event) => update("nama", event.target.value)}
          placeholder="Contoh: Budi"
          aria-invalid={errors.nama ? true : undefined}
          aria-describedby={errors.nama ? "collab-nama-error" : undefined}
        />
        {errors.nama && (
          <p id="collab-nama-error" className="text-xs text-bronze">
            {errors.nama}
          </p>
        )}
      </div>

      <div className="grid gap-1.5">
        <label className="creator-field-label" htmlFor="collab-usaha">
          Nama usaha / brand
        </label>
        <input
          id="collab-usaha"
          className="creator-field"
          value={values.usaha}
          onChange={(event) => update("usaha", event.target.value)}
          placeholder="Contoh: Kopi Karsa"
          aria-invalid={errors.usaha ? true : undefined}
          aria-describedby={errors.usaha ? "collab-usaha-error" : undefined}
        />
        {errors.usaha && (
          <p id="collab-usaha-error" className="text-xs text-bronze">
            {errors.usaha}
          </p>
        )}
      </div>

      <div className="grid gap-1.5">
        <label className="creator-field-label" htmlFor="collab-kota">
          Kota / lokasi
        </label>
        <input
          id="collab-kota"
          className="creator-field"
          value={values.kota}
          onChange={(event) => update("kota", event.target.value)}
          placeholder="Contoh: Bandung"
          aria-invalid={errors.kota ? true : undefined}
          aria-describedby={errors.kota ? "collab-kota-error" : undefined}
        />
        {errors.kota && (
          <p id="collab-kota-error" className="text-xs text-bronze">
            {errors.kota}
          </p>
        )}
      </div>

      <div className="grid gap-1.5">
        <label className="creator-field-label" htmlFor="collab-kontak">
          Kontak <span className="font-normal opacity-80">(opsional)</span>
        </label>
        <input
          id="collab-kontak"
          className="creator-field"
          value={values.kontak}
          onChange={(event) => update("kontak", event.target.value)}
          placeholder="Nomor WA atau email"
        />
      </div>

      <div className="sm:col-span-2">
        <Button type="submit" variant="bronze" size="hero" className="w-full px-6 sm:w-auto">
          <Send /> Salin &amp; buka DM Instagram <ArrowUpRight />
        </Button>
        <p className="mt-2 text-xs leading-5 opacity-65">
          Isian kamu disalin otomatis, lalu DM @nasutionboy terbuka di tab baru. Tinggal tempel dan kirim.
        </p>
      </div>
    </form>
  );
}
