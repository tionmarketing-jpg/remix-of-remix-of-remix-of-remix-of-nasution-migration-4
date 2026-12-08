import { useEffect, useState } from "react";
import logoNb from "@/assets/local/logo-nb.webp";

/** One brief document-opening flourish; navigation never mounts it again. */
export function SiteIntro() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const dismiss = () => setVisible(false);
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motion.matches) {
      dismiss();
      return;
    }
    const timer = window.setTimeout(dismiss, 1500);
    window.addEventListener("keydown", dismiss, { once: true });
    window.addEventListener("pointerdown", dismiss, { once: true });
    motion.addEventListener("change", dismiss, { once: true });
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("keydown", dismiss);
      window.removeEventListener("pointerdown", dismiss);
      motion.removeEventListener("change", dismiss);
    };
  }, []);

  if (!visible) return null;

  return (
    <div className="creator-intro" aria-hidden="true">
      <div className="creator-intro-brand">
        <div className="creator-intro-mark">
          <span className="creator-intro-ring" />
          <img src={logoNb} alt="" width={256} height={256} loading="eager" />
        </div>
        <p className="font-logo text-3xl font-bold">Nasution Boy<span className="text-bronze-soft">.</span></p>
        <div className="creator-intro-line"><span /></div>
      </div>
    </div>
  );
}