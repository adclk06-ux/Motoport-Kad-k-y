import { ImageIcon } from "lucide-react";

interface ImagePlaceholderProps {
  label?: string;
  className?: string;
}

/** Görsel sağlanana kadar gösterilen geçici alan. */
export default function ImagePlaceholder({
  label = "Görsel eklenecek",
  className = "",
}: ImagePlaceholderProps) {
  return (
    <div
      className={`flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-carbon-800 to-carbon-900 text-bone-faint ${className}`}
      role="img"
      aria-label={label}
    >
      <ImageIcon className="h-7 w-7" aria-hidden="true" />
      <span className="text-xs tracking-wide">{label}</span>
    </div>
  );
}
