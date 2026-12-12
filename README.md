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
<img width="1066" height="874" alt="image" src="https://github.com/user-attachments/assets/9c842cb7-1322-4f5a-aaf4-aae1eef84c62" />

### 2. Tek Görev Detayı (`GET /tasks/1`)
<img width="1059" height="613" alt="image" src="https://github.com/user-attachments/assets/18b8a3d5-4911-4898-ba9c-e380094ad42d" />

### 3. Yeni Görev Oluşturma (`POST /tasks`)
<img width="1078" height="862" alt="image" src="https://github.com/user-attachments/assets/a37e737f-14ec-4d0c-b3aa-065e6b6b8e37" />

### 4. Görev Güncelleme (`PUT /tasks/1`)
<img width="1060" height="853" alt="image" src="https://github.com/user-attachments/assets/67a92c71-f787-4ba0-80aa-7a92ccd5d61a" />

### 5. Görev Silme (`DELETE /tasks/2`)
<img width="1063" height="432" alt="image" src="https://github.com/user-attachments/assets/a6f08e00-95a2-4a46-9686-7bd53ad73c2b" />
