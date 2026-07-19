import Link from "next/link";

/**
 * Metin tabanlı geçici logo. Gerçek logo dosyası sağlandığında
 * public/images/logo.svg olarak eklenip bu bileşen güncellenebilir.
 */
export default function Logo({ className = "" }: { className?: string }) {
  return (
    <Link
      href="/"
      className={`group inline-flex items-baseline gap-1.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent ${className}`}
      aria-label="Motoport Kadıköy — Ana Sayfa"
    >
      <span className="font-display text-xl font-extrabold uppercase tracking-tight text-bone transition-colors duration-300 group-hover:text-bone">
        Motoport
      </span>
      <span className="text-xs font-semibold uppercase tracking-[0.3em] text-accent">
        Kadıköy
      </span>
    </Link>
  );
}
