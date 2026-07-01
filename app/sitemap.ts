import type { MetadataRoute } from 'next';
const base = 'https://orvyn.com.tr';
const pages = ['', 'hakkimizda', 'hizmetler', 'urunler', 'karbon-yonetimi', 'blog', 'iletisim'];
export default function sitemap(): MetadataRoute.Sitemap {
  return pages.map((p) => ({
    url: `${base}/${p}`,
    lastModified: new Date(),
    changeFrequency: p === '' ? 'weekly' : 'monthly',
    priority: p === '' ? 1 : 0.8
  }));
}
