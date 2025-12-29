// --- HTML Elemanlarını Seçme ---
const nextIcon = document.querySelector(".next");
const prevIcon = document.querySelector(".prev");
const imageContainer = document.querySelector(".imageContainer");
const imgs = document.querySelectorAll("img");

// --- Değişkenler ---
let currentImg = 1;
let timeout;

// --- Geri Butonu Olayı ---
prevIcon.addEventListener("click", () => {
  currentImg--;
  clearTimeout(timeout); // Otomatik geçiş sayacını sıfırla (çakışmasın diye)
  updateImg();
});

// --- İleri Butonu Olayı ---
nextIcon.addEventListener("click", () => {
  currentImg++;
  clearTimeout(timeout); // Tıklanınca sayacı sıfırla
  updateImg();
});

// --- Ana Fonksiyon: Resmi Güncelle ve Kaydır ---
function updateImg() {
  // 1. Resim sayısı sınırlarını kontrol et
  if (currentImg > imgs.length) {
    currentImg = 1; // Son resimden sonra başa dön
  } else if (currentImg < 1) {
    currentImg = imgs.length; // İlk resimden geriye gidince sona git
  }

  // 2. Slider'ı kaydır (Matematiksel Hesaplama)
  // Her resim 700px genişliğinde. 2. resim için 700px, 3. resim için 1400px sola kaymalı.
  // Formül: (MevcutResim - 1) * 700
  imageContainer.style.transform = `translateX(-${(currentImg - 1) * 700}px)`;

  // 3. Otomatik Geçiş Zamanlayıcısı
  // Her 4 saniyede bir sonraki resme geç
  timeout = setTimeout(() => {
    currentImg++;
    updateImg();
  }, 4000);
}

// Uygulama başladığında ilk kez çalıştır
updateImg();