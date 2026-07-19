# Motoport Kadıköy

Motosiklet ekipmanı, parça ve aksesuarları için Kadıköy merkezli kurumsal web sitesi.

## Teknoloji

- Next.js 15 (App Router)
- TypeScript
- Tailwind CSS 3
- Lucide ikonları

## Kurulum

```bash
npm install
```

## Ortam Değişkenleri

Proje Google Places API ve Google Maps Embed için aşağıdaki değişkenleri bekler. `.env.example` dosyasını kopyalayıp doldurun:

```bash
cp .env.example .env.local
```

```env
GOOGLE_MAPS_API_KEY=your_api_key
GOOGLE_PLACE_ID=your_place_id
```

`.env` ve `.env.local` `.gitignore` ile korunur; asla commit edilmemelidir.

## Geliştirme

```bash
npm run dev
```

## Derleme

```bash
npm run build
```

## Doğrulama

```bash
npm run typecheck
npm run lint
```

## İçerik Yönetimi

Tüm iletişim bilgileri, menü ve sosyal medya bağlantıları `config/site.ts` üzerinden düzenlenebilir. Ürün, kategori ve yorum verileri `data/` klasöründedir.
