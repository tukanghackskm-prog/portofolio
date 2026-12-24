const kalimatKetik = "Mahasiswa Teknik Informatika & Desainer Grafis";
const elemenTeks = document.getElementById("teks-ketik");
const areaBiodata = document.getElementById("area-biodata");
const audio = document.getElementById("musik-latar");
const btnMusik = document.getElementById("btn-musik");
const btnTema = document.getElementById("btn-tema");

let indeksHuruf = 0;
let sudahPernahDiputar = false;

// Volume awal musik 50%
audio.volume = 0.5;

// Cek tema tersimpan saat halaman pertama dibuka
if (localStorage.getItem("tema-portofolio") === "light") {
    document.body.classList.add("light-mode");
    btnTema.textContent = "🌙 Mode Gelap";
}

// Animasi efek ketik di Halaman 1
function jalankanAnimasiKetik() {
    if (indeksHuruf < kalimatKetik.length) {
        elemenTeks.textContent += kalimatKetik.charAt(indeksHuruf);
        indeksHuruf++;
        setTimeout(jalankanAnimasiKetik, 60);
    } else {
        setTimeout(() => {
            areaBiodata.classList.add("tampil");
        }, 300);
    }
}

window.onload = jalankanAnimasiKetik;

// Fungsi ganti Dark / Light Mode
function toggleTema() {
    document.body.classList.toggle("light-mode");
    const isLight = document.body.classList.contains("light-mode");
    
    if (isLight) {
        btnTema.textContent = "🌙 Mode Gelap";
        localStorage.setItem("tema-portofolio", "light");
    } else {
        btnTema.textContent = "☀️ Mode Terang";
        localStorage.setItem("tema-portofolio", "dark");
    }
}

// Fungsi tombol Putar / Jeda musik
function toggleMusik() {
    if (audio.paused) {
        audio.play();
        btnMusik.textContent = "⏸️ Jeda Musik";
        sudahPernahDiputar = true;
    } else {
        audio.pause();
        btnMusik.textContent = "🎵 Putar Musik";
    }
}

// Fungsi pindah halaman + memicu ulang animasi halaman tujuan
function bukaHalaman(idHalamanTujuan, putarOtomatis = false) {
    const semuaHalaman = document.querySelectorAll('.halaman');
    semuaHalaman.forEach(function(hal) {
        hal.classList.remove('aktif');
    });

    const halamanTarget = document.getElementById(idHalamanTujuan);
    // Trik reflow agar animasi CSS berulang setiap kali halaman dibuka
    void halamanTarget.offsetWidth;
    halamanTarget.classList.add('aktif');

    // Scroll halus ke atas (berguna saat dibuka di HP)
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Putar musik otomatis saat pertama kali klik tombol pindah halaman
    if (putarOtomatis && !sudahPernahDiputar && audio.paused) {
        audio.play().then(() => {
            btnMusik.textContent = "⏸️ Jeda Musik";
            sudahPernahDiputar = true;
        }).catch(() => {});
    }
}

// Fungsi kirim pesan dari Form Kontak ke Email
function kirimPesan(event) {
    event.preventDefault();
    const nama = document.getElementById("input-nama").value.trim();
    const pesan = document.getElementById("input-pesan").value.trim();
    
    const subjek = encodeURIComponent(`Pesan Portofolio dari ${nama}`);
    const isiBody = encodeURIComponent(`Halo Dimas,\n\n${pesan}\n\nSalam,\n${nama}`);
    
    window.location.href = `mailto:dimastama330@gmail.com?subject=${subjek}&body=${isiBody}`;
}