Chart.js 2.9.4 / Moment 2.31.0 custom bundle — 7 Aralık 2026

Gerçek yerel checkout:
/Users/berkay.aydemir/Desktop/VKB/ChatGPT/chartjs-with-newer-moment

Kullanıcının origin reposu boştu (branch/commit/dosya yok). source/ resmi
https://github.com/chartjs/Chart.js.git v2.9.4, commit
9bd4cf82fda9f50a5fb50b72843e06ab88124278 kaynağından oluşturuldu.
Upstream Git geçmişi yerelde .git/upstream-chartjs altında korunur.
Kaynaklar alt modül olarak değil, doğrudan bu repoya dahil edilmiştir.
Kullanıcı isteğiyle içerik GitHub main dalında paylaşılmak üzere hazırlandı.
PR oluşturulmadı.

Ürünler: source/dist/Chart.bundle.js ve Chart.bundle.min.js
Chart.js + Moment + tr locale tek JS içindedir. Harici moment gerekmez.
Paket mevcut Chart globalini korur; global moment dışa aktarmaz (upstream gibi).
Türkçe locale kaydı eklendi; varsayılan locale davranışı en olarak korundu.
Banka dosyaları sağlanmadığından özel mevcut Türkçe uygulama davranışı ile
uçtan uca karşılaştırma yapılmadı. CSHTML, jQuery ve banka bağımlılıkları değiştirilmedi.

Yeniden build: Node v24.22.3, npm 10.9.2, Gulp 4.0.2, Rollup 1.26.0,
rollup-plugin-terser 5.1.2, macOS arm64.
Kökte ./rebuild.sh çalıştırın (Node/npm geliştirme makinesinde gerekli).
SOURCE_DATE_EPOCH=1604361600 banner yılını 2020 olarak sabitler.
package-lock.json v3 korunmuştur; eski upstream v1 lock baseline/ altındadır.
Temiz npm ci --ignore-scripts --legacy-peer-deps sonrası aynı hashler doğrulandı.
Kurulum scriptleri çalıştırılmadı. Eski build araçları korunmuştur; tüm bağımlılık
npm audit raporunda 138 bulgu vardır, omit=dev raporunda 0 bulgu vardır.
Bu sonuç bütün güvenlik açıklarının kapandığı anlamına gelmez.

Testler:
cd tests && npm ci --ignore-scripts && cd ..
node tests/static.cjs
node tests/server.cjs
Tarayıcıda http://127.0.0.1:8765/run?bundle=source/dist/Chart.bundle.js
ve bundle=source/dist/Chart.bundle.min.js açın. Sonuçlar logs/ içine yazılır.
Baseline: bundle=baseline/Chart.bundle.js veya baseline/Chart.bundle.min.js.
Modern API azaltma: &legacy=1; varsayılan CSS enjeksiyonu: &css=default.
CSP kontrol sayfası: http://127.0.0.1:8765/control

Upstream Jasmine/Karma testleri (min bundle, fixtures dahil):
BASELINE=1 node tests/upstream.cjs
veya node tests/upstream.cjs
Ardından http://localhost:9876/ adresini tarayıcıda açın. Tek koşudan sonra kapanır.
Runner upstream testlerini değiştirmez, tarayıcı otomatik başlatma yerine harici
bağlantı kabul eder. Kaynak yerine test edilen gerçek bundle yüklenir.
Bu ortamda komut satırından Chrome/Headless Shell başlatma işletim sistemi
MachPort izni nedeniyle başarısız oldu; gerçek testler bağlı uygulama tarayıcısında
Chrome/158 user agent ile yapıldı. Firefox/Safari/IE9 test edilmedi.

CSP: default-src 'none'; script-src 'self'; style-src 'self'; connect-src 'self'.
Chart.js varsayılan CSS enjeksiyonu baseline ve candidate'da inline style ihlali
üretir. Testte Chart.platform.disableCSSInjection=true ve harici Chart.css ile
Chart.js kaynaklı ihlal oluşmadı. Boş kontrol sayfasında da çıkan sourceFile boş
stil ihlali tarayıcı ortamı kaynaklı görünür; tüm ortam için sıfır CSP ihlali iddiası yok.
unsafe-eval ve unsafe-inline eklenmedi. Bankanın gerçek CSP politikası test edilmedi.

report.html ayrıntılı sonuçları ve resmi kaynakları içerir.
SHA256SUMS.txt kaynak/üretim dosyalarının hash listesidir.
logs/ ham başarısızlıklar, güvenlik taramaları ve karşılaştırma sonuçlarını içerir.
licenses/ klasörünü dağıtımda koruyun.
