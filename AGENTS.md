# AGENTS.md — Gold Tarım Web Sitesi

## Proje Bağlamı
Next.js (App Router) + Payload CMS + PostgreSQL (Supabase) ile geliştirilen,
GOLD Tarım Makineleri için kurumsal tanıtım ve ürün katalog sitesi.
E-ticaret yok. Firma personeli, kurulacak yönetim paneli üzerinden içerik
güncelleyecek.
GOLD, kendi markası altında tarım makinesi üreten bir Türk firmasıdır (distribütör değil, üretici). Ürün gamı: çapa makineleri, motopomplar, çok amaçlı motorlar, aksesuar/yedek parça. Hedef kitle: son kullanıcı çiftçiler, bayi/toptancılar ve ihracat alıcıları.

## Klasör Yapısı
- `src/app/(frontend)/` — herkese açık site sayfaları
- `src/app/(payload)/` — Payload'ın admin paneli ve API rotaları, elle
  düzenlenmez
- `src/collections/` — Payload koleksiyon tanımları (Categories, Products,
  Dealers, vb.)
- `payload.config.ts` — yeni koleksiyon eklerken buraya da import + kayıt
  eklenmesi gerekir

## Çalışma Şekli
- **Kod yazmadan önce her zaman bir plan sun**, onay bekle, sonra uygula.
  Onaysız dosya değiştirme veya yeni bağımlılık ekleme.
- Bir işlemde en fazla **5 dosyaya** dokun. Daha fazlası gerekiyorsa
  işi parçalara böl ve her parça için ayrı onay al.
- Sadece istenen değişikliğin kapsamındaki dosyalara dokun; ilgisiz
  dosyaları "iyileştirmek" için değiştirme.
- Emoji kullanma — ne kodda, ne yorumlarda, ne commit mesajlarında.

## Karar Geçmişi
Mimari kararların gerekçesi için `decisions.md` dosyasına bak. Yeni
önemli bir mimari karar alındığında oraya da bir satır ekle.

## Dil Kuralları
- Kod, değişken/fonksiyon adları, dosya adları: **İngilizce**
- Kod içi yorumlar: kısa ve gerekliyse İngilizce
- Commit mesajları: **Türkçe**, kısa ve açıklayıcı
  (örn. "Categories koleksiyonuna slug alanı eklendi")
- Bana yapılan açıklamalar: **Türkçe**

## Veri Modeli Kuralları
- Kategoriye göre değişen özellikler (teknik özellik tablosu gibi) **sabit
  sütun değil, esnek/dinamik alan yapısı** ile tanımlanır.
- Model sayısı, istatistik gibi hesaplanabilir değerler elle girilmez;
  ilgili veriden türetilir.
- Yeni bir koleksiyon eklerken hem `src/collections/` içine dosya
  oluştur hem `payload.config.ts`'e import + `collections` dizisine
  ekleme yap — biri unutulursa panelde görünmez.

## Test Yaklaşımı
- Şu aşamada yalnızca **Happy Path** (temel, beklenen senaryo) testleri
  yazılır. Edge-case/hata senaryosu testleri kapsamda değil.
- Test eklerken önce ne test edileceği tek cümlede açıklanır, sonra kod
  yazılır.

## Ortam ve Güvenlik
- `.env` dosyasına asla gerçek değerler dışında bir şey yazma, ve bu
  dosyayı commit'e ekleme (`.gitignore` zaten kapsıyor, kontrolsüz
  bırakma).
- Yeni bir ortam değişkeni gerekiyorsa hem yerel `.env` hem Vercel
  Environment Variables güncellenmesi gerektiğini hatırlat.

## Next.js Notları
- App Router kullanılıyor, Pages Router alışkanlıklarıyla kod yazma.
- Server/Client Component ayrımına dikkat et: state veya browser API'ı
  gerekmeyen bileşenler varsayılan olarak server component kalsın.


## Payload Kullanım Kuralları
- Server Component veya Server Action içinden veri çekerken HTTP REST API
  (`fetch`) kullanma. Doğrudan `getPayload` ile Local API fonksiyonlarını
  (`payload.find`, `payload.findByID`) kullan — daha hızlı ve tip-güvenlidir.
- Yeni bir koleksiyon eklendiğinde veya koleksiyon şeması değiştirildiğinde
  tip üretme komutunu çalıştırıp `payload-types.ts` dosyasını güncelle.

## Stil Kuralları
- Renkleri hardcoded (ör. #0D0D0D, #F88A00) yazma; `src/app/(frontend)/globals.css`
  içindeki `@theme` bloğunda tanımlı tema değişkenlerini kullan.