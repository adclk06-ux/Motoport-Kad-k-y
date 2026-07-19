/**
 * Motoport Kadıköy — merkezi site yapılandırması.
 * Tüm iletişim bilgileri, menü ve sosyal medya bağlantıları buradan düzenlenir.
 * "DÜZENLENECEK" işaretli alanlar gerçek bilgilerle güncellenmelidir.
 */

export const siteConfig = {
  name: "Motoport Kadıköy",
  tagline: "Yola Güvenle Çık",
  description:
    "Motosiklet ekipmanında kalite, güvenlik ve doğru seçim Motoport Kadıköy'de. Kask, mont, eldiven, bot ve koruma ekipmanlarında uzman danışmanlık.",
  url: "https://www.motoportkadikoy.com", // DÜZENLENECEK: gerçek alan adı

  contact: {
    address:
      "Zühtüpaşa, Hasan Kamil Sporel Sokak No: 14/C, 34724 Kadıköy/İstanbul",
    phone: "0549 717 74 00",
    phoneRaw: "+905497177400",
    whatsapp: "905497177400",
    email: "info@motoportkadikoy.com",
    directionsUrl:
      "https://www.google.com/maps/dir/?api=1&destination=Z%C3%BCht%C3%BCppa%C5%9Fa%2C+Hasan+Kamil+Sporel+Sokak+No%3A+14%2FC%2C+34724+Kad%C4%B1k%C3%B6y%2FIstanbul",
    mapsEmbedUrl: "/api/maps-embed",
  },

  hours: [
    // DÜZENLENECEK: gerçek çalışma saatleri
    { days: "Pazartesi – Cumartesi", hours: "Saat bilgisi eklenecek" },
    { days: "Pazar", hours: "Saat bilgisi eklenecek" },
  ],

  social: {
    // DÜZENLENECEK: gerçek sosyal medya bağlantıları (boş bırakılan gösterilmez)
    instagram: "",
    facebook: "",
    youtube: "",
    x: "",
  },

  nav: [
    { label: "Ana Sayfa", href: "/" },
    { label: "Ürünler", href: "/urunler" },
    { label: "Motor Parçaları & Aksesuarları", href: "/motor-parcalari" },
    { label: "Markalar", href: "/markalar" },
    { label: "Hakkımızda", href: "/hakkimizda" },
    { label: "İletişim", href: "/iletisim" },
  ],

  legalNav: [
    { label: "KVKK Aydınlatma Metni", href: "/kvkk" },
    { label: "Gizlilik Politikası", href: "/gizlilik-politikasi" },
    { label: "Çerez Politikası", href: "/cerez-politikasi" },
  ],
};

export const phoneLink = () => `tel:${siteConfig.contact.phoneRaw}`;

export const whatsappLink = (message?: string) => {
  const base = `https://wa.me/${siteConfig.contact.whatsapp}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
};

export type SiteConfig = typeof siteConfig;
