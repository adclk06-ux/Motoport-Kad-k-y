import Image from "next/image";
import ImagePlaceholder from "@/components/ui/ImagePlaceholder";

interface SmartImageProps {
  src: string | null;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
  placeholderLabel?: string;
}

/**
 * src verilmişse optimize edilmiş next/image, verilmemişse placeholder gösterir.
 * Kapsayıcı elemanın position: relative olması gerekir.
 */
export default function SmartImage({
  src,
  alt,
  className = "object-cover",
  sizes = "(max-width: 768px) 100vw, 50vw",
  priority = false,
  placeholderLabel,
}: SmartImageProps) {
  if (!src) {
    return <ImagePlaceholder label={placeholderLabel} />;
  }
  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      priority={priority}
      className={className}
    />
  );
}
