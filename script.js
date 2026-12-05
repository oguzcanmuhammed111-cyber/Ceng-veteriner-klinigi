// 1. VERİ KAYNAĞI (HİZMETLER VE SAHİPLENDİRME):
// Ana sayfadaki kartlar, detay sayfasındaki içerik ve randevu formundaki seçim listesi bu diziden beslenir.
// Tüm görseller proje klasöründeki 'resimler/' alt klasöründen yerel olarak çekilir.
const klinikVerileri = [
    {
        id: "1",
        tur: "Klinik Hizmeti",
        baslik: "Genel Muayene ve Check-Up",
        resim: "resimler/muayene.png",
        kisaAciklama: "Detaylı fiziksel muayene, stetoskop kontrolü, ateş, nabız ve genel sağlık taraması.",
        detayAciklama: "Uzman veteriner hekimlerimiz tarafından dostunuzun kulak, göz, ağız, deri ve iç organ kontrolleri eksiksiz şekilde yapılır.",
        ekBilgi: "Süre: Ortalama 30 Dakika | Ücret: 750 TL"
    },
    {
        id: "2",
        tur: "Klinik Hizmeti",
        baslik: "Cerrahi ve Kısırlaştırma",
        resim: "resimler/cerrahi.png",
        kisaAciklama: "Steril ameliyathane ortamında gaz anestezisi eşliğinde güvenli operasyon ve operasyon sonrası yakın takip.",
        detayAciklama: "Modern ameliyathanemizde kan tahlili kontrolleri sonrasında minimum risk ile kısırlaştırma ve yumuşak doku cerrahisi gerçekleştirilir.",
        ekBilgi: "Ön Muayene ve Kan Tahlili Gereklidir"
    },
    {
        id: "3",
        tur: "Klinik Hizmeti",
        baslik: "Aşılama ve Parazit Uygulaması",
        resim: "resimler/asilama.png",
        kisaAciklama: "Minik dostlarınız için güvenilir sağlık hizmeti; iç-dış parazit koruması ve dönemsel zorunlu koruyucu aşı uygulamaları.",
        detayAciklama: "Dostunuzun bağışıklık sistemini güçlendirmek için uluslararası standartlarda soğuk zincir aşıları uygulanır ve dijital aşı karnesine işlenir.",
        ekBilgi: "Süre: 15 Dakika | Aşı Takibi Dahil"
    },
    {
        id: "4",
        tur: "Sahiplendirme",
        hayvanTuru: "Köpek",
        baslik: "Mochi (2 Aylık Shiba Mix)",
        resim: "resimler/mochi.png",
        kisaAciklama: "Oyuncu, insan canlısı, kulakları dik ve ilk parazit uygulamaları tamamlanmış sevimli yavru köpek.",
        detayAciklama: "Kliniğimizde sağlık kontrolleri tamamlanan Mochi, ömürlük sıcak yuvasını arıyor. Tuvalet eğitimine başlanmıştır.",
        ekBilgi: "Yaş: 2 Aylık | Cinsiyet: Erkek | Sağlık: Tam"
    },
    {
        id: "5",
        tur: "Sahiplendirme",
        hayvanTuru: "Kedi",
        baslik: "Tarçın (4 Aylık Tekir Kedi)",
        resim: "resimler/tarcin.png",
        kisaAciklama: "Sakin huylu, kuru mamaya alışık ve iç-dış parazitleri yapılmış yavru kedi.",
        detayAciklama: "Apartman yaşamına tamamen uyumlu, kucak seven çok uysal bir yavrudur. Ücretsiz olarak sahiplendirilecektir.",
        ekBilgi: "Yaş: 4 Aylık | Cinsiyet: Dişi | Sağlık: Tam"
    },
    {
        id: "6",
        tur: "Sahiplendirme",
        hayvanTuru: "Köpek",
        baslik: "Boncuk (3 Aylık Golden Retriever)",
        resim: "resimler/boncuk.png",
        kisaAciklama: "Çocuklarla arası çok iyi, enerjik ve ilk karma aşısı yapılmış yavru köpek.",
        detayAciklama: "Aile ortamına kolayca alışabilen, sevgi dolu Boncuk için bahçeli veya düzenli yürüyüş imkanı olan bir yuva arıyoruz.",
        ekBilgi: "Yaş: 3 Aylık | Cinsiyet: Erkek | Sağlık: İlk Aşıları Tam"
    },
    {
        id: "7",
        tur: "Sahiplendirme",
        hayvanTuru: "Kedi",
        baslik: "Pamuk (5 Aylık Scottish Fold)",
        resim: "resimler/pamuk.png",
        kisaAciklama: "Kum eğitimi tam, sessiz ve uyumlu ev kedisi.",
        detayAciklama: "Tüm parazit ve karma aşı uygulamaları kliniğimizde yapılmıştır. Sakin bir ev ortamında ömürlük yuvasını bekliyor.",
        ekBilgi: "Yaş: 5 Aylık | Cinsiyet: Dişi | Sağlık: Tam"
    }
];

// 2. VERİ KAYNAĞI (AŞI TAKVİMİ):
// asitakvimi.html sayfasındaki tabloya satır olarak eklenecek rutin aşı bilgilerini tutar.
const asiVerileri = [
    { donem: "6 - 8 Haftalık", tur: "Kedi & Köpek", asi: "İç ve Dış Parazit Uygulaması", aciklama: "Her 2-3 ayda bir düzenli tekrarlanır." },
    { donem: "8 - 9 Haftalık", tur: "Köpek", asi: "Karma Aşı (1. Doz)", aciklama: "Gençlik hastalığı ve kanlı ishale karşı korur." },
    { donem: "8 - 9 Haftalık", tur: "Kedi", asi: "Karma Aşı (1. Doz)", aciklama: "Viral solunum yolu ve sindirim hastalıklarına karşı korur." },
    { donem: "10 - 11 Haftalık", tur: "Kedi & Köpek", asi: "Karma Aşı (2. Doz)", aciklama: "İlk dozdan 21 gün sonra uygulanır, yılda 1 tekrarlanır." },
    { donem: "12 Haftalık", tur: "Kedi & Köpek", asi: "Kuduz Aşısı", aciklama: "Yasal olarak zorunludur. Yılda 1 kez tekrarlanır." },
    { donem: "14 Haftalık", tur: "Kedi", asi: "Lösemi Aşısı (1. ve 2. Doz)", aciklama: "21 gün arayla 2 doz yapılır, yılda 1 tekrarlanır." }
];

// SAYFA YÜKLENDİĞİNDE ÇALIŞAN ANA BLOK: Hangi HTML sayfası açıksa sadece o sayfanın kodunu çalıştırır.
document.addEventListener("DOMContentLoaded", function () {

    // BÖLÜM 1: LİSTELEME SAYFASI (index.html)
    // Görevi: klinikVerileri dizisini döngüyle gezer, türüne göre hizmet veya sahiplendirme
    // bölümüne HTML kartları üretir ve detay linkine '?id=' parametresi ekler.
    const hizmetListesi = document.getElementById("hizmet-listesi");
    const sahiplendirmeListesi = document.getElementById("sahiplendirme-listesi");
    if (hizmetListesi && sahiplendirmeListesi) {
        klinikVerileri.forEach(item => {
            const kart = document.createElement("div");
            kart.className = "kart";
            kart.innerHTML = `
                <img src="${item.resim}" alt="${item.baslik}" class="kart-resim">
                <div class="kart-icerik">
                    <span class="etiket">${item.tur}</span>
                    <h3>${item.baslik}</h3>
                    <p>${item.kisaAciklama}</p>
                    <a href="hizmetler.html?id=${item.id}" class="btn">Detayları İncele</a>
                </div>
            `;
            if (item.tur === "Klinik Hizmeti") {
                hizmetListesi.appendChild(kart);
            } else {
                sahiplendirmeListesi.appendChild(kart);
            }
        });
    }

    // BÖLÜM 2: DETAY SAYFASI (hizmetler.html)
    // Görevi: Adres çubuğundaki '?id=' bilgisini okur, dizideki eşleşen kaydı bulur,
    // detay kutusunu doldurur ve randevu butonuna aynı id'yi taşıyan link ekler.
    const detayAlani = document.getElementById("detay-alani");
    if (detayAlani) {
        const urlParams = new URLSearchParams(window.location.search);
        const secilenId = urlParams.get("id");
        const bulunan = klinikVerileri.find(item => item.id === secilenId);

        if (bulunan) {
            detayAlani.innerHTML = `
                <img src="${bulunan.resim}" alt="${bulunan.baslik}" class="detay-resim">
                <span class="etiket">${bulunan.tur}</span>
                <h2>${bulunan.baslik}</h2>
                <p>${bulunan.detayAciklama}</p>
                <div class="detay-bilgi">
                    <strong>Önemli Bilgiler:</strong> ${bulunan.ekBilgi}
                </div>
                <a href="randevu.html?id=${bulunan.id}" class="btn">Bu İşlem İçin Randevu / Başvuru Yap</a>
                <a href="index.html" class="btn btn-gri">Geri Dön</a>
            `;
        } else {
            detayAlani.innerHTML = `<p>Kayıt bulunamadı. Lütfen <a href="index.html">ana sayfaya</a> dönün.</p>`;
        }
    }

    // BÖLÜM 3: FORM SAYFASI (randevu.html)
    // Görevi: 1) İşlem seçim kutusunu doldurur. 2) Detay sayfasından gelindiyse ilgili
    // hizmeti ve hayvan türünü otomatik seçer. 3) Gönderimde tüm alanları doğrular.
    const randevuFormu = document.getElementById("randevu-formu");
    if (randevuFormu) {
        const secimKutusu = document.getElementById("secim");
        const hayvanTuruKutusu = document.getElementById("hayvanTuru");

        // Açılır listeye tüm hizmetleri ve sahiplendirme dostlarını ekler
        klinikVerileri.forEach(item => {
            const option = document.createElement("option");
            option.value = item.baslik;
            option.textContent = `${item.tur} - ${item.baslik}`;
            secimKutusu.appendChild(option);
        });

        // URL'den gelen id varsa ilgili öğeyi ve (sahiplendirme ise) hayvan türünü otomatik seçili getirir
        const urlParams = new URLSearchParams(window.location.search);
        const gelenId = urlParams.get("id");
        if (gelenId) {
            const seciliOge = klinikVerileri.find(item => item.id === gelenId);
            if (seciliOge) {
                secimKutusu.value = seciliOge.baslik;
                if (seciliOge.hayvanTuru) {
                    hayvanTuruKutusu.value = seciliOge.hayvanTuru;
                }
            }
        }

        // Form gönderildiğinde çalışacak doğrulama ve onay mesajı oluşturma olayı
        randevuFormu.addEventListener("submit", function (e) {
            e.preventDefault(); // Sayfanın yenilenmesini engeller
            let gecerliMi = true;

            const adSoyad = document.getElementById("adSoyad").value.trim();
            const telefon = document.getElementById("telefon").value.trim();
            const hayvanTuru = hayvanTuruKutusu.value;
            const hayvanAdi = document.getElementById("hayvanAdi").value.trim();
            const secim = secimKutusu.value;
            const tarih = document.getElementById("tarih").value;

            // Ad Soyad kontrolü
            if (adSoyad.length < 3) {
                document.getElementById("hata-ad").style.display = "block";
                gecerliMi = false;
            } else {
                document.getElementById("hata-ad").style.display = "none";
            }

            // Telefon kontrolü
            if (telefon.length < 10 || isNaN(telefon)) {
                document.getElementById("hata-tel").style.display = "block";
                gecerliMi = false;
            } else {
                document.getElementById("hata-tel").style.display = "none";
            }

            // Hayvan türü kontrolü
            if (hayvanTuru === "") {
                document.getElementById("hata-tur").style.display = "block";
                gecerliMi = false;
            } else {
                document.getElementById("hata-tur").style.display = "none";
            }

            // İşlem / Dost seçimi kontrolü
            if (secim === "") {
                document.getElementById("hata-secim").style.display = "block";
                gecerliMi = false;
            } else {
                document.getElementById("hata-secim").style.display = "none";
            }

            // Tarih kontrolü
            if (tarih === "") {
                document.getElementById("hata-tarih").style.display = "block";
                gecerliMi = false;
            } else {
                document.getElementById("hata-tarih").style.display = "none";
            }

            // Tüm alanlar geçerliyse yeşil onay kutusunu ekranda gösterir ve formu temizler
            if (gecerliMi) {
                const basariKutusu = document.getElementById("basari-kutusu");
                const adBilgisi = hayvanAdi ? ` (<strong>${hayvanAdi}</strong>)` : "";
                basariKutusu.style.display = "block";
                basariKutusu.innerHTML = `Sayın <strong>${adSoyad}</strong>, <strong>${hayvanTuru}</strong> dostumuz${adBilgisi} için <strong>${secim}</strong> konulu <strong>${tarih}</strong> tarihli talebiniz alınmıştır. En kısa sürede dönüş yapılacaktır.`;
                randevuFormu.reset();
            }
        });
    }

    // BÖLÜM 4: TABLO SAYFASI (asitakvimi.html)
    // Görevi: asiVerileri dizisindeki her elemanı tablo satırı (<tr>) olarak
    // #asi-tablosu içine ekler.
    const asiTablosu = document.getElementById("asi-tablosu");
    if (asiTablosu) {
        asiVerileri.forEach(satir => {
            const tr = document.createElement("tr");
            tr.innerHTML = `
                <td><strong>${satir.donem}</strong></td>
                <td>${satir.tur}</td>
                <td>${satir.asi}</td>
                <td>${satir.aciklama}</td>
            `;
            asiTablosu.appendChild(tr);
        });
    }
});