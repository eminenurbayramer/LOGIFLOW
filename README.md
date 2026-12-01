
# LOGIFLOW

## 1. Proje Tanımı

LOGIFLOW, lojistik ve sevkiyat süreçlerinin dijital
ortamda yönetilmesini sağlayan React tabanlı bir
web uygulamasıdır.

Uygulama, firmaların sevkiyat kayıtlarını oluşturmasına,
listelemesine, güncellemesine, silmesine ve takip
etmesine olanak sağlar.

## 2. Projenin Amacı

- Lojistik süreçlerini dijitalleştirmek
- Sevkiyat kayıtlarını merkezi bir panelde yönetmek
- Sevkiyat durumlarını takip etmek
- Operasyonel süreçleri kolaylaştırmak
- Kullanıcı dostu bir arayüz sunmak

## 3. Kullanılan Teknolojiler

- React
- JavaScript
- HTML5
- Pure CSS
- Vite
- LocalStorage
- Git ve GitHub

## 4. Uygulama Özellikleri

- Yeni sevkiyat oluşturma (Create)
- Sevkiyatları listeleme (Read)
- Sevkiyat bilgilerini güncelleme (Update)
- Sevkiyat silme (Delete)
- Dinamik istatistik kartları
- Sevkiyat arama
- Duruma göre filtreleme
- Filtreleri temizleme
- LocalStorage ile kalıcı kayıt
- Renkli sevkiyat durum etiketleri
- Responsive tasarım

## 5. Sevkiyat Veri Modeli

| Alan | Açıklama |
|---|---|
| id | Benzersiz kayıt kimliği |
| shipmentNumber | Sevkiyat numarası |
| company | Firma adı |
| origin | Çıkış noktası |
| destination | Varış noktası |
| transportType | Taşıma türü |
| weight | Yük ağırlığı |
| departureDate | Çıkış tarihi |
| deliveryDate | Tahmini teslimat tarihi |
| status | Sevkiyat durumu |
| description | Açıklama |

## 6. Proje Yapısı

    logiflow/
    ├── src/
    │   ├── components/
    │   │   ├── Header.jsx
    │   │   ├── Stats.jsx
    │   │   ├── ShipmentForm.jsx
    │   │   ├── ShipmentList.jsx
    │   │   └── ShipmentFilter.jsx
    │   ├── App.jsx
    │   ├── App.css
    │   ├── index.css
    │   └── main.jsx
    ├── public/
    ├── package.json
    └── README.md

## 7. Kurulum ve Çalıştırma

Gerekli bağımlılıkların kurulması:

    npm install

Uygulamanın çalıştırılması:

    npm run dev

Production çıktısının oluşturulması:

    npm run build

## 8. Veri Saklama

Uygulamada sevkiyat bilgileri LocalStorage
kullanılarak tarayıcıda saklanmaktadır.

Sayfa yenilendiğinde kayıtlar korunmaktadır.
Uygulama harici bir veritabanı veya backend
servisi kullanmamaktadır.

## 9. Test Sonuçları

| Test | Sonuç |
|---|---|
| Sevkiyat oluşturma | Başarılı |
| Sevkiyat listeleme | Başarılı |
| Sevkiyat güncelleme | Başarılı |
| Sevkiyat silme | Başarılı |
| Dinamik istatistikler | Başarılı |
| Arama | Başarılı |
| Filtreleme | Başarılı |
| Filtreleri temizleme | Başarılı |
| LocalStorage | Başarılı |
| Durum etiketleri | Başarılı |
| Genel tasarım | Başarılı |

## 10. Geliştirici

Emine Nur Bayramer

Yönetim Bilişim Sistemleri

Software Persona Eğitim Programı - 2026

## 11. Uygulama Ekran Görüntüleri

### Yönetim Paneli

![Dashboard](screenshots/01-dashboard.jpeg)

### Sevkiyat Oluşturma Formu

![Shipment Form](screenshots/02-shipment-form.jpeg)

### Sevkiyat Listesi

![Shipment List](screenshots/03-shipment-list.jpeg)

### Arama ve Filtreleme

![Search and Filter](screenshots/04-search-filter.jpeg)
## 12. Canlı Uygulama

LOGIFLOW uygulaması Netlify platformunda başarıyla yayınlanmıştır.

- Canlı uygulama: https://logiflow-xeet.netlify.app
- GitHub: https://github.com/eminenurbayramer/LOGIFLOW

Canlı ortamda gerçekleştirilen 8 fonksiyonel test başarıyla tamamlanmıştır.
