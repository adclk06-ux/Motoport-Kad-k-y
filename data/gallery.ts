import type { GalleryImage } from "@/types";

/**
 * Mağaza galerisi.
 * Fotoğraflar public/images/gallery/ altına eklenip src alanına yol verilir
 * (örn. "/images/gallery/magaza-1.jpg"). src: null olan kareler geçici
 * placeholder olarak gösterilir.
 */
export const galleryImages: GalleryImage[] = [
  { id: "galeri-1", src: null, alt: "Motoport Kadıköy mağaza içi — kask reyonu" },
  { id: "galeri-2", src: null, alt: "Motoport Kadıköy mağaza içi — mont ve tekstil bölümü" },
  { id: "galeri-3", src: null, alt: "Motoport Kadıköy mağaza cephesi" },
  { id: "galeri-4", src: null, alt: "Motoport Kadıköy — ekipman deneme alanı" },
  { id: "galeri-5", src: null, alt: "Motoport Kadıköy — aksesuar reyonu" },
  { id: "galeri-6", src: null, alt: "Motoport Kadıköy ekibi müşteriyle ilgilenirken" },
];
