# AI Destekli Kod Kalite Analizörü

Modern, karanlık tema destekli bir web uygulaması ile kodunuzu yapay zeka kullanarak analiz edin.

## 🚀 Özellikler

- **Drag & Drop Dosya Yükleme**: Kod dosyalarınızı sürükleyip bırakın
- **AI Destekli Analiz**: GPT-4 Turbo ile detaylı kod incelemesi
- **Kapsamlı Raporlama**: 
  - Genel kalite puanı (0-100)
  - Özet değerlendirme
  - Tespit edilen sorunlar (hata/uyarı)
  - İyileştirme önerileri
- **Modern Arayüz**: Karanlık tema, animasyonlar ve responsive tasarım

## 📋 Gereksinimler

- Node.js 18+ 
- npm veya yarn
- OpenAI API anahtarı

## 🛠️ Kurulum

1. Bağımlılıkları yükleyin:
```bash
npm install
```

2. `.env.local` dosyası oluşturun ve OpenAI API anahtarınızı ekleyin:
```bash
# .env.local dosyası oluşturun
touch .env.local
```

Dosya içeriği:
```env
OPENAI_API_KEY=your_openai_api_key_here
```

> **Not**: OpenAI API anahtarını [OpenAI Platform](https://platform.openai.com/api-keys) adresinden alabilirsiniz.

3. Geliştirme sunucusunu başlatın:
```bash
npm run dev
```

4. Tarayıcınızda [http://localhost:3000](http://localhost:3000) adresini açın.

## 📁 Desteklenen Dosya Formatları

- JavaScript (.js, .jsx)
- TypeScript (.ts, .tsx)
- Python (.py)
- Java (.java)
- C/C++ (.c, .cpp)
- C# (.cs)
- Go (.go)
- Ruby (.rb)
- PHP (.php)
- Swift (.swift)
- Kotlin (.kt)
- Rust (.rs)
- Vue (.vue)
- HTML/CSS (.html, .css, .scss)
- SQL (.sql)

## 🏗️ Proje Yapısı

```
code-quality-analyzer/
├── app/
│   ├── api/
│   │   └── analyze/
│   │       └── route.ts      # OpenAI API entegrasyonu
│   ├── globals.css           # Global stiller
│   ├── layout.tsx            # Root layout
│   └── page.tsx              # Ana sayfa
├── components/
│   ├── Dashboard.tsx         # Analiz sonuçları
│   ├── FileUploader.tsx      # Dosya yükleme bileşeni
│   ├── LoadingAnimation.tsx  # Yükleme animasyonu
│   └── ScoreCircle.tsx       # Dairesel skor göstergesi
├── types/
│   └── analysis.ts           # TypeScript tipleri
└── .env.local                # Ortam değişkenleri (oluşturmanız gerekiyor)
```

## 🔒 Güvenlik

- API anahtarları sunucu tarafında saklanır
- Kullanıcı kodları kalıcı olarak saklanmaz
- Tüm API istekleri HTTPS üzerinden yapılır

## 📝 API Yanıt Formatı

```json
{
  "score": 85,
  "summary": "Kod genel olarak iyi yapılandırılmış...",
  "issues": [
    {
      "type": "warning",
      "line": 15,
      "message": "Değişken ismi daha açıklayıcı olabilir"
    }
  ],
  "suggestions": [
    "Error handling eklenebilir",
    "Fonksiyonlar daha küçük parçalara bölünebilir"
  ]
}
```

## 🎨 Teknolojiler

- [Next.js 15](https://nextjs.org/) - React Framework
- [TypeScript](https://www.typescriptlang.org/) - Tip güvenliği
- [Tailwind CSS](https://tailwindcss.com/) - Stil
- [Lucide React](https://lucide.dev/) - İkonlar
- [OpenAI API](https://openai.com/) - AI analizi

## 📄 Lisans

MIT
