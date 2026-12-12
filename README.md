# TASKFLOW - Görev ve Proje Yönetim Sistemi API

Node.js ve Express.js kullanılarak geliştirilmiş, ekiplerin görevlerini, atamalarını, durumlarını ve önceliklerini takip etmesini sağlayan REST API projesidir.

## Klasör Yapısı

```text
taskflow-api/
├── controllers/
│   └── taskController.js
├── data/
│   └── tasks.json
├── middlewares/
│   └── logger.js
├── routes/
│   └── taskRoutes.js
├── screenshots/
│   ├── 1-get-all.png
│   ├── 2-get-by-id.png
│   ├── 3-post-create.png
│   ├── 4-put-update.png
│   └── 5-delete.png
├── index.js
├── package.json
├── PROJE_TANITIM.md
└── README.md
```

## Kurulum ve Çalıştırma

1. Projeyi bilgisayarınıza indirin:
   ```bash
   git clone [https://github.com/ulcnzey/taskflow-api.git](https://github.com/ulcnzey/taskflow-api.git)
   cd taskflow-api
   ```

2. Bağımlılıkları yükleyin:
   ```bash
   npm install
   ```

3. Sunucuyu başlatın:
   ```bash
   node index.js
   ```

Sunucu varsayılan olarak `http://localhost:3000` adresinde çalışacaktır.

## API Endpoint'leri

| Metod | Endpoint | Açıklama |
| :--- | :--- | :--- |
| `GET` | `/tasks` | Tüm görevleri listeler |
| `GET` | `/tasks/:id` | Belirli bir görevin detayını getirir |
| `POST` | `/tasks` | Yeni görev oluşturur |
| `PUT` | `/tasks/:id` | Mevcut görevi günceller |
| `DELETE` | `/tasks/:id` | Belirtilen görevi siler |

## Middleware

- **Logger Middleware (`middlewares/logger.js`)**: API'ye gelen her isteğin zaman damgasını, HTTP metodunu ve endpoint bilgisini konsola kaydeder.

## Dokümantasyon

Projenin amacını, senaryosunu ve sistem özetini içeren detaylı dokümana [PROJE_TANITIM.md](./PROJE_TANITIM.md) dosyasından ulaşabilirsiniz.

## Postman Test Ekran Görüntüleri

### 1. Tüm Görevleri Listeleme (`GET /tasks`)
[screenshots/1-get-all.png]

### 2. Tek Görev Detayı (`GET /tasks/1`)
[screenshots/2-get-by-id.png]

### 3. Yeni Görev Oluşturma (`POST /tasks`)
[screenshots/3-post-create.png]

### 4. Görev Güncelleme (`PUT /tasks/1`)
[screenshots/4-put-update.png]

### 5. Görev Silme (`DELETE /tasks/2`)
[screenshots/5-delete.png]