// Pengaturan sederhana. Isi URL tiket saat penjualan benar-benar tersedia.
const CRTW_CONFIG = {
  eventTicketUrl: "", // contoh: https://alamat-penjualan-tiket-resmi
  matchTicketUrl: "" // isi tautan resmi tiket pertandingan jika tersedia
};

document.getElementById("year").textContent = new Date().getFullYear();

const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
menuButton.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
}));

// Tombol tiket hanya tampil jika URL resmi sudah diisi.
if (CRTW_CONFIG.eventTicketUrl.trim()) {
  const ticketBox = document.getElementById("event-ticket");
  const ticketLink = document.getElementById("event-ticket-link");
  ticketLink.href = CRTW_CONFIG.eventTicketUrl;
  ticketBox.hidden = false;
}

// Flashscore tidak menyediakan API publik resmi.
// Jadwal dan skor dibuka melalui halaman Persib di Flashscore.
