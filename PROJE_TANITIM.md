# TASKFLOW - Görev ve Proje Yönetim Sistemi API
**Proje Tanıtım Dokümanı**

## 1. Projenin Amacı
TASKFLOW projesi, bir yazılım ekibi içerisindeki görevlerin merkezi, düzenli ve izlenebilir bir şekilde yönetilmesini sağlamak amacıyla geliştirilmiş bir **REST API** backend uygulamasıdır. Bu proje ile Node.js çalışma ortamı, Express.js ile sunucu geliştirme, modüler routing/controller mimarisi, middleware kullanımı, temel CRUD operasyonları ve JSON tabanlı veri yönetimi pratik olarak uygulanmıştır.

## 2. Proje Senaryosu
Bir yazılım şirketi; ekip üyelerine atanan görevleri, bu görevlerin güncel durumlarını (`pending`, `in-progress`, `completed`) ve öncelik seviyelerini (`low`, `medium`, `high`) tek bir sistem üzerinden takip etmek istemektedir. Geliştirilen API, herhangi bir ön yüz (frontend) veya mobil uygulamaya bağlanabilecek şekilde tamamen REST standartlarına uygun olarak tasarlanmıştır.

## 3. Sistem Özeti ve Mimari Yapı
Proje, kod okunabilirliğini ve bakım kolaylığını artırmak amacıyla katmanlı ve modüler bir klasör yapısıyla geliştirilmiştir:

- **`index.js`**: Express uygulamasını başlatır, JSON gövde çözümleyicisini (`express.json()`) ve Logger middleware'ini devreye alır, `/tasks` rotasını bağlar.
- **`routes/taskRoutes.js`**: `/tasks` altındaki tüm HTTP isteklerini ilgili controller fonksiyonlarına yönlendirir.
- **`controllers/taskController.js`**: Görev ekleme, listeleme, detay görüntüleme, güncelleme ve silme iş mantığını yürütür; verileri `fs` modülü üzerinden JSON dosyasına kalıcı olarak işler.
- **`middlewares/logger.js`**: Sunucuya gelen her isteğin zaman damgasını (ISO formatında), HTTP metodunu ve hedef endpoint bilgisini konsola kaydeder.
- **`data/tasks.json`**: Görev kayıtlarının kalıcı olarak tutulduğu JSON veri kaynağıdır.

## 4. Veri Modeli
Sistemdeki her bir görev kaydı aşağıdaki alanlardan oluşmaktadır:

| Alan | Tür | Açıklama |
| :--- | :--- | :--- |
| `id` | Number | Görevin benzersiz kimlik numarası |
| `title` | String | Görev başlığı (zorunlu alan) |
| `description` | String | Görevin detaylı açıklaması |
| `status` | String | Görev durumu (`pending`, `in-progress`, `completed`) |
| `priority` | String | Öncelik seviyesi (`low`, `medium`, `high`) |
| `assignee` | String | Görevin atandığı ekip üyesi |
| `createdAt` | String | Görevin oluşturulma tarih ve saati |

## 5. Temel API Endpoint'leri (CRUD)
- **`GET /tasks`**: Sistemdeki tüm görevleri listeler (`200 OK`).
- **`GET /tasks/:id`**: Belirtilen ID'ye sahip görevin detayını getirir (`200 OK` / bulunamazsa `404 Not Found`).
- **`POST /tasks`**: Yeni bir görev oluşturur (`201 Created` / başlık eksikse `400 Bad Request`).
- **`PUT /tasks/:id`**: Mevcut bir görevin bilgilerini günceller (`200 OK` / bulunamazsa `404 Not Found`).
- **`DELETE /tasks/:id`**: Belirtilen görevi sistemden siler (`200 OK` / bulunamazsa `404 Not Found`).

## 6. Test Süreci
Geliştirilen tüm CRUD endpoint'leri **Postman** üzerinden tek tek test edilmiş; isteklerin beklenen HTTP durum kodları ve JSON yanıtlarıyla sorunsuz çalıştığı doğrulanmıştır. Testlere ait ekran görüntüleri `screenshots/` klasörü altında sunulmuştur.