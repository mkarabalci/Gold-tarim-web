# decisions.md — GOLD Tarım Web Sitesi

> Bu dosya, projede alınan kritik mimari, teknoloji ve tasarım kararlarını gerekçeleriyle birlikte belgelendirir — "ne yapıldığı" değil "neden öyle yapıldığı" burada tutulur. AGENTS.md kuralları anlatır, bu dosya o kuralların arkasındaki sebebi anlatır.

>Yeni bir karar alındığında buraya tarihli bir girdi eklenir. Henüz doğrulanmamış varsayımlar "Sebep" veya ayrı bir not olarak açıkça işaretlenir, doğrulanmış gerçeklerle karıştırılmaz.

---

### Proje Kapsamı ve Ürün Hiyerarşisi
- Seçim: **Satış içermeyen tanıtım + ürün katalog sitesi**; hiyerarşi **Kategori → Seri → Model**
- Son Güncelleme Tarihi: 21.07.2026
- Sebep: Firma satış yapmıyor, sadece tanıtım ve bayi yönlendirmesi istiyor. Firma üretici (distribütör değil), tek marka altında ürün serileri var — Semak gibi distribütör modelli referanslar (marka bazlı ayrım) uymuyor; Yağmur/Bertolini gibi üretici modeli (seri bazlı) daha uygun bulundu.

### Teknoloji Yığını
- Seçim: **Next.js (App Router, TypeScript, Tailwind CSS v4) + Payload CMS v3 + PostgreSQL (Supabase, Frankfurt/eu-central-1) + Vercel**
- Son Güncelleme Tarihi: 23.07.2026
- Alternatifler: WordPress + ACF (hızlı ama özel tasarım ve panel esnekliği için elverişsiz), sıfırdan özel backend/.NET/Node (ERP entegrasyonu ihtiyacı yok, gereksiz kapsam), Neon (veritabanı için değerlendirildi, Supabase seçildi)
- Sebep: React bilgisi zaten vardı, geçiş kolaydı. Panelin hazır gelmesi gerekiyordu çünkü firma personeli içeriği kendi güncelleyecek. Headless mimari (Next.js + Payload ayrı katmanlar) zayıf mobil internette hız avantajı sağlıyor. TypeScript entegrasyonu otomatik tip üretimiyle hata riskini azaltıyor.

### Veritabanı Bağlantı Tipi
- Seçim: **Session Pooler** (Direct Connection değil)
- Son Güncelleme Tarihi: 22.07.2026
- Sebep: Direct Connection IPv6 gerektiriyor, geliştirme ortamı IPv4 üzerinden bağlanıyor; Session Pooler bu uyumsuzluğu çözüyor.

### Veritabanı Bağlantı Tipi — Session Pooler'dan Transaction Pooler'a Geçiş
- Seçim: **Transaction Pooler** (port 6543), Session Pooler (port 5432) yerine — yukarıdaki IPv6/IPv4 gerekçesi hâlâ geçerli, Direct Connection'a dönülmüyor
- Son Güncelleme Tarihi: 28.07.2026
- Sebep: Session Pooler'ın 15 bağlantı limiti doluyordu (`EMAXCONNSESSION`) — yerel geliştirme (`next dev`) ve firmanın canlı siteden panele girmesi aynı anda aynı veritabanına bağlanınca, Session modu her açık istemci soketine (boşta olsa bile) kalıcı bir arka uç bağlantısı ayırdığı için limit hızla doluyordu. Transaction modu bağlantıları işlem bazında paylaştırdığı için aynı anda çok daha fazla istemciye izin veriyor.
- Not: Payload'ın Postgres adaptörü (`@payloadcms/db-postgres`, Drizzle'ın `node-postgres` dialect'i üzerinden ham `pg.Pool` kullanıyor) hiçbir zaman isimlendirilmiş (named) prepared statement oluşturmuyor (kod incelendi, `.prepare()` çağrısı yok) — bu yüzden Transaction modunun yasakladığı şeyle çakışmıyor, ek bir "prepared statement kapatma" ayarı gerekmedi.
- Doğrulama: Geçiş sonrası yerel `next dev` (şema push dahil) ve firmanın canlı panel kullanımı aynı anda test edildi, hata görülmedi — yukarıdaki `pushDevSchema`/Transaction modu uyumluluğu artık doğrulanmış bir gerçek, varsayım değil.

### Ürün Özellikleri Mimarisi
- Seçim: **Esnek/dinamik alan yapısı** (array field: label + value çiftleri), sabit sütun değil
- Son Güncelleme Tarihi: 23.07.2026
- Sebep: Kategoriye göre özellik seti değişiyor (çapa makinesinde bıçak sayısı, motopompta debi gibi farklı alanlar). Sabit şema bu farkı taşıyamaz; yeni kategori eklendiğinde migration gerekmemesi de ek avantaj.

### Payload CMS v3 Entegrasyonu ve Local API
- Seçim: **Payload Local API (`getPayload`)**
- Son Güncelleme Tarihi: 23.07.2026
- Sebep: Server Component'lerde HTTP REST (`fetch`) yerine doğrudan `getPayload` çağrısı yapmak tip-güvenli sonuç döner ve gereksiz ağ gecikmesini ortadan kaldırır.

### Veritabanı ve Şema Güncellemeleri
- Seçim: **Payload tip üretimi** (`payload generate:types` veya tanımlıysa `npm run generate:types`)
- Son Güncelleme Tarihi: 23.07.2026
- Karar: Koleksiyon şemaları (Products, Dealers vb.) her değiştiğinde tipler yeniden üretilecek, frontend tarafında elle DTO/Interface yazılmayacak.

### Payload Tip Üretimi ve Node.js Modül Sistemi
- Seçim: **`package.json`'a `"type": "module"` eklendi**
- Son Güncelleme Tarihi: 23.07.2026
- Sebep: Node 22 üzerinde `payload generate:types` komutu çalıştırılırken `ERR_REQUIRE_ASYNC_MODULE` hatası alındı. `payload.config.ts` CommonJS olarak yorumlanıyordu, ama `@payloadcms/richtext-lexical` paketi üst düzey (top-level) `await` içeren saf bir ESM modülü olduğu için tsx bunu `require()` ile çağırınca çöküyordu. Projeyi ESM olarak işaretlemek Node'un modülü doğrudan `import` etmesini sağladı ve sorunu çözdü; değişiklik sonrası dev sunucusu ve admin panel test edildi, sorun görülmedi.

### Bayi ve Servis Ağı Gösterimi
- Seçim: **İl/İlçe bazlı gruplanmış, aranabilir kart listesi** (harita değil)
- Son Güncelleme Tarihi: 23.07.2026
- Sebep: Firmanın bayi/servis sayısı henüz netleşmedi (doğrulanmadı, küçük-orta ölçekli bir ağ olduğu varsayılıyor). İnteraktif harita gereksiz API maliyeti ve geliştirme süresi getiriyor. Bayi sayısı gerçekte büyürse (kaba/doğrulanmamış eşik: 30-40+) harita tekrar değerlendirilebilir.

### İletişim Formu Spam Koruması
- Seçim: **Cloudflare Turnstile**
- Son Güncelleme Tarihi: 23.07.2026
- Alternatifler: Google reCAPTCHA (v2: görsel bulmaca ile kullanıcıyı yoruyor; v3: görünmez ama Google'ın geniş çaplı takip altyapısına veri gönderiyor)
- Sebep: Turnstile görünmez çalışırken Google'ın takip altyapısına veri paylaşmıyor, KVKK açısından daha temiz bir tercih.

### Görsel Optimizasyon ve Sunucu İş Yükü
- Seçim: **Next.js `<Image />` bileşeni**
- Son Güncelleme Tarihi: 23.07.2026
- Karar: Özel Sharp betikleri yazmak yerine Next.js'in talep anında (on-demand) WebP/AVIF dönüştürme özelliği kullanılacak.

### Barındırma ve Domain Sahipliği
- Seçim: **Geliştirmede kişisel hesap, canlıda firma hesabı**
- Son Güncelleme Tarihi: 23.07.2026
- Sebep: Vercel'in ücretsiz planı ticari kullanıma kapalı. Altyapının firmaya ait olması, iş ilişkisi bittiğinde erişim/mülkiyet anlaşmazlığı çıkmasını önlüyor.

### Kategori İkonları
- Seçim: **Categories koleksiyonuna `icon` alanı** (text, lucide-react ikon adı, örn. "sprout")
- Son Güncelleme Tarihi: 23.07.2026
- Alternatifler: Kod içinde slug → ikon eşleme objesi tutmak
- Sebep: Firma personeli kod bilmeden yeni kategori ekleyebilmeli. Kod içi eşleme her yeni kategoride bir geliştirici müdahalesi gerektirir, bu panelden-yönetim şartına aykırı.

### Dosya Depolama (Vercel Serverless Uyumluluğu)
- Seçim: **Vercel Blob** (`@payloadcms/storage-vercel-blob`)
- Son Güncelleme Tarihi: 24.07.2026
- Alternatifler: Supabase Storage (S3-uyumlu, `@payloadcms/storage-s3` ile bağlanır — zaten kullanılan Supabase planına dahil olabilir ama manuel S3-uyumluluk config'i gerektirir), Cloudflare R2 (en ucuz/taşınabilir ama üçüncü bir vendor hesabı eklerdi)
- Sebep: Payload'ın varsayılan yerel disk yükleme sistemi Vercel'in serverless ortamında kalıcı çalışmıyor (dosya sistemi ephemeral). Vercel Blob, Payload'ın resmi ilk-taraf eklentisiyle geliyor ve en az config/hata yüzeyine sahip; zaten ticari kullanım için Vercel Pro'ya geçilecek olduğundan ek maliyet marjinal. Gerçek bir müşteri projesi olduğu için operasyonel risk/bakım kolaylığı, maliyetten öncelikli tutuldu.

### Site Ayarları (İletişim Bilgileri)
- Seçim: **Yeni bir `site-settings` Payload Global'i** — adres, telefon, mesai saati, kuruluş yılı, sosyal medya linkleri
- Son Güncelleme Tarihi: 23.07.2026
- Sebep: Bu bilgiler nadiren değişse de panelden güncellenebilir olmalı, koda gömülmemeli. Kapsam bilinçli olarak dar tutuldu (yalnızca header/footer için gereken alanlar); firma rakamları gibi diğer olası site ayarları alanları ihtiyaç oldukça eklenecek.

### Tema/Stil Uygulaması
- Seçim: **Tailwind CSS v4'ün CSS-first `@theme` bloğu** ile marka renk/font tokenleri (`--color-accent`, `--color-surface` vb.) tanımlandı
- Son Güncelleme Tarihi: 23.07.2026
- Sebep: AGENTS.md'nin "renkleri hardcoded yazma, tema değişkenlerini kullan" kuralı; bileşenlerde inline hex yerine bu tokenlerden türeyen Tailwind utility sınıfları kullanılıyor.

### Site Yapısı: Çok Sayfalı Mimari
- Seçim: **Çok sayfalı yapı** — Anasayfa (özet/teaser) + ayrı Kurumsal, Ürünler (liste), Ürün Detay, Bayilerimiz, İletişim sayfaları
- Son Güncelleme Tarihi: 28.07.2026
- Sebep: Tasarım mockup'ları ayrı sayfa/route yapısında hazırlandı ve onaylandı; ürün sayısı arttıkça tek sayfa sürdürülemez hale geliyordu. Anasayfa artık tüm içeriği tekrar etmiyor, ilgili tam sayfalara link veren bir özet görünümüne dönüşüyor.

### Ürün Hiyerarşisi Görünürlüğü (Seri Katmanı)
- Seçim: **Ürünler sayfasında yalnızca Kategori filtresi**; Seri ayrı bir filtre veya sayfa olarak gösterilmiyor, sadece ürün kartında küçük bir etiket olarak görünüyor
- Son Güncelleme Tarihi: 28.07.2026
- Sebep: Kategori → Seri → Model veri modeli korunuyor ama mevcut küçük katalog için üç seviyeli gezinme gereksiz karmaşıklık yaratıyor; seri bilgisi kaybolmadan (etiket olarak) sade bir listeleme tercih edildi.

### Marka Adı
- Seçim: **"GOLD Tarım Makineleri" (kısa: GOLD)**
- Son Güncelleme Tarihi: 28.07.2026
- Sebep: Ürün gamı sadece çapa makinesinden (power tiller) ibaret değil; motopomp, çok amaçlı motor ve aksesuar da var. Tasarım mockup'larında geçen "GOLD Power Tiller" ismi yalnızca bir kategoriyi işaret ettiği için yanıltıcı bulundu ve kullanılmayacak.

### Dil
- Seçim: **Yalnızca Türkçe** — site ve admin panelinde çok dillilik (TR/EN) ilk sürümde yok
- Son Güncelleme Tarihi: 28.07.2026
- Sebep: İngilizce içerik kaynağı yok; yarım/otomatik çeviri kaliteyi düşürür. Firma tek dilde daha rahat yönetir. İhracat ihtiyacı netleşirse ikinci fazda değerlendirilebilir.

### Kurumsal Sayfa İçerik Yönetimi
- Seçim: **Yeni bir `company-info` Payload global'i** (tarihçe/timeline, misyon, vizyon, üretim tesisi, sertifikalar)
- Son Güncelleme Tarihi: 28.07.2026
- Alternatifler: Statik kod (içerik nadiren değişiyor ama panelden yönetim şartına aykırı düşerdi)
- Sebep: Firma personeli bu içeriği de (yeni sertifika, güncellenmiş tarihçe vb.) panelden düzenleyebilmeli; site-settings'e benzer dar kapsamlı bir global tercih edildi.

### İletişim Formu Kapsamı (İlk Sürüm)
- Seçim: **Yalnızca arayüz** — form ilk sürümde gerçek gönderim yapmıyor (Turnstile + e-posta/DB kaydı sonraki bir faz)
- Son Güncelleme Tarihi: 28.07.2026
- Sebep: Gerçek gönderim yeni bağımlılık ve ortam değişkeni (Turnstile secret, e-posta servisi) gerektiriyor; bu, ayrı onaylanacak bir iş parçası olarak bırakıldı. Kullanıcıyı yanıltmamak için sahte "başarılı" mesajı da gösterilmeyecek.

---

## Netleşmemiş Sorular

### Faaliyet bazlı gezinme
"Hangi işi yapacaksınız?" bölümü bazı tasarım iterasyonlarında var,
bazılarında yok. Netleşince yukarıya taşınıp tarihlenecek.