const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

if(hamburger) {
    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('nav-active');
        hamburger.classList.toggle('toggle');
    });
}
// Mağazadan tıklanan paketi forma taşır
document.querySelectorAll('a[href="#iletisim"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const paketAdi = this.parentElement.querySelector('h3').innerText;
        const selectBox = document.getElementById('hizmet-secimi');
        
        if(selectBox) {
            // Basit bir eşleştirme yapıyoruz
            for (let option of selectBox.options) {
                if (paketAdi.includes(option.text)) {
                    selectBox.value = option.value;
                    break;
                }
            }
        }
    });
});

const hizmetler = [
    {t:"WEB", h:"Aylık Web Paketi", f:"1.500", e:"2.200", b:"FIRSAT", a:"Sitenizi kuralım, her ay bakımını yapalım. İlk aya özel indirim!"},
    {t:"WEB", h:"Hızlı Landing Page", f:"4.500", e:"6.500", b:"%30 İNDİRİM", a:"48 saatte teslim, reklamlarınız için yüksek dönüşümlü tek sayfa."},
    {t:"DESTEK", h:"SEO Başlangıç", f:"2.500", e:"4.000", b:"POPÜLER", a:"Google'da görünür olmaya başlayın. Küçük işletmeler için en iyi tercih."},
    {t:"WEB", h:"E-Ticaret Giriş", f:"12.500", e:"18.000", b:"EN ÇOK SATAN", a:"Kendi mağazanızı açın, komisyonsuz satışın keyfini çıkarın."},
    {t:"API", h:"Sanal POS Kurulumu", f:"3.500", e:"5.000", b:"HIZLI", a:"Kredi kartıyla ödeme almak için tüm teknik altyapı kurulumu."},
    {t:"API", h:"Pazaryeri Bağlantısı", f:"6.000", e:"9.000", b:"%35 İNDİRİM", a:"Ürünlerinizi Trendyol ve Hepsiburada'ya tek tıkla aktarın."},
    {t:"GÜVENLİK", h:"SSL & Güvenlik Paketi", f:"1.500", e:"2.500", b:null, a:"Sitenizi 'Güvenli Değil' uyarısından kurtarın ve verileri şifreleyin."},
    {t:"DESTEK", h:"Teknik Destek (Aylık)", f:"1.000", e:"1.500", b:"AVANTAJ", a:"Siteniz asla bozulmasın. 7/24 izleme ve aylık raporlama."},
    {t:"DESTEK", h:"Hız Optimizasyonu", f:"2.500", e:"4.500", b:"%45 İNDİRİM", a:"Yavaş açılan sitelere son! Google puanınızı 90+ üzerine taşıyalım."},
    {t:"TASARIM", h:"Logo Tasarımı", f:"2.000", e:"3.500", b:null, a:"Markanızın kimliğini yansıtan, akılda kalıcı profesyonel logo."},
    {t:"YAZILIM", h:"Basit CRM Paneli", f:"15.000", e:"25.000", b:"SÜPER FİYAT", a:"Müşteri ve sipariş takibini profesyonel bir panelden yönetin."},
    {t:"YAZILIM", h:"Chatbot (Temel)", f:"5.000", e:"7.500", b:null, a:"Müşterilerinize mesai saatleri dışında otomatik yanıt verin."},
    {t:"API", h:"SMS & Mail Kurulumu", f:"2.000", e:"3.000", b:null, a:"Otomatik sipariş ve onay mesajları gönderen API altyapısı."},
    {t:"VERİ", h:"Raporlama (Temel)", f:"4.000", e:"6.500", b:null, a:"İşinizi büyütmek için gereken tüm veriler şık bir panelde."},
    {t:"TASARIM", h:"Sosyal Medya Tasarım", f:"3.000", e:"5.000", b:"AYLIK", a:"Haftalık içerik planlaması ve 3 adet profesyonel görsel tasarım."},
    {t:"GÜVENLİK", h:"Sistem Yedekleme", f:"1.000", e:"2.000", b:null, a:"Veri kaybına son! Her gün otomatik yedekleme ve bulut depolama."},
    {t:"VERİ", h:"SQL Veri Temizliği", f:"2.500", e:"4.000", b:null, a:"Veritabanı optimizasyonu ile sistem hızını %50 artırın."},
    {t:"MOBİL", h:"Web-to-App Mobil", f:"15.000", e:"30.000", b:"SINIRLI", a:"Sitenizi 1 hafta içinde mobil uygulamaya dönüştürelim."},
    {t:"YAZILIM", h:"Bulut Arşiv", f:"10.000", e:"15.000", b:null, a:"Şirket dosyalarına her yerden güvenli erişim sağlayan panel."},
    {t:"DESTEK", h:"Google Harita Kaydı", f:"1.500", e:"2.500", b:"HEDİYE", a:"İşletmenizi Google Haritalar'da en üst sıraya taşıyalım."}
];

// Döngüyü Güncellenmiş Haline Göre Düzenle
const grid = document.getElementById('grid');
grid.innerHTML = "";

hizmetler.forEach(hizmet => {
    // Eğer badge (rozet) varsa HTML ekle
    const badgeHTML = hizmet.b ? `<div class="badge ${hizmet.b === 'EN ÇOK SATAN' ? 'best-seller' : ''}">${hizmet.b}</div>` : '';
    
    grid.innerHTML += `
        <div class="p-card">
            ${badgeHTML}
            <div class="p-tag">${hizmet.t}</div>
            <h3>${hizmet.h}</h3>
            <p>${hizmet.a}</p>
            <div class="p-price">
                <span class="old-price">₺${hizmet.e}</span> 
                <span>₺${hizmet.f} ${hizmet.f.includes('/') ? '' : ''}</span>
            </div>
            <a href="iletisim.html" class="p-btn">Hemen Başlayalım</a>
        </div>
    `;
});

// ... (hizmetler dizisi aynı kalsın)

const grid = document.getElementById('grid');
grid.innerHTML = "";

hizmetler.forEach((hizmet, index) => {
    const badgeHTML = hizmet.b ? `<div class="badge ${hizmet.b === 'EN ÇOK SATAN' ? 'best-seller' : ''}">${hizmet.b}</div>` : '';
    
    // Kart HTML'ini oluştur
    const card = `
        <div class="p-card" style="transition-delay: ${index * 100}ms"> 
            ${badgeHTML}
            <div class="p-tag">${hizmet.t}</div>
            <h3>${hizmet.h}</h3>
            <p>${hizmet.a}</p>
            <div class="p-price">
                <span class="old-price">₺${hizmet.e}</span> 
                <span>₺${hizmet.f}</span>
            </div>
            <a href="iletisim.html" class="p-btn">Hemen Başlayalım</a>
        </div>
    `;
    
    grid.innerHTML += card;
});

// Sayfa yüklendikten kısa bir süre sonra kartları göster
setTimeout(() => {
    const cards = document.querySelectorAll('.p-card');
    cards.forEach(card => card.classList.add('show'));
}, 100);