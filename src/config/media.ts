/**
 * Merkezi Medya Yapılandırması
 *
 * Tüm video ve görsel kaynaklarını buradan tek seferde değiştirebilirsiniz.
 * Yerel dosyalarınızı "public/media/" klasörüne koyun. GitHub Pages alt dizinlerinde
 * (örn. kullanici.github.io/repo-adi/) sorunsuz çalışması için yollar "./media/..."
 * şeklinde göreceli tanımlanmıştır.
 *
 * Video alanlarına yerel MP4 yolu yerine doğrudan YouTube Shorts, standart YouTube
 * (youtu.be / watch?v=) veya Vimeo linki yapıştırabilirsiniz; oynatıcı kaynağı
 * otomatik algılar.
 *
 * campusPhoto: İstanbul Nişantaşı Üniversitesi NeoTech Kampüs'e ait gerçek bir
 * fotoğrafı eklemek istediğinizde (örn. "./media/kampus-giris.jpg" veya bir görsel
 * URL'i) bu alanı doldurmanız yeterlidir. Boş bırakıldığında temiz bir yer tutucu
 * ve 360° Sokak Görünümü bağlantısı gösterilir.
 */
export const MEDIA_CONFIG = {
  g3ParkingVideo: './media/g3-otopark-giris.mp4',
  carsiEntranceVideo: './media/carsi-giris.mp4',
  parkingPricesImage: './media/otopark-ucretleri.png',
  campusPhoto: './media/kampus-giris.jpg',
} as const;
