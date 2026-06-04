const days = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
const months = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];

function pad(n, len = 2) { return String(n).padStart(len, '0'); }

function update() {
    const now = new Date();
    const h = now.getHours(), m = now.getMinutes(), s = now.getSeconds(), ms = now.getMilliseconds();

    document.getElementById('h1').textContent = pad(h)[0];
    document.getElementById('h2').textContent = pad(h)[1];
    document.getElementById('m1').textContent = pad(m)[0];
    document.getElementById('m2').textContent = pad(m)[1];
    document.getElementById('s1').textContent = pad(s)[0];
    document.getElementById('s2').textContent = pad(s)[1];
    document.getElementById('ms').textContent = pad(ms, 3);

    const pct = (s / 60) * 100;
    document.getElementById('sec-bar').style.width = pct + '%';
    document.getElementById('sec-num').textContent = pad(s);

    const day = days[now.getDay()];
    const date = `${day}, ${pad(now.getDate())} ${months[now.getMonth()]} ${now.getFullYear()}`;
    document.getElementById('date').textContent = date;

    // Teks yang ingin ditampilkan
    const textToType = "Selamat Datang di page Jam Digital, Disini anda akan menemukan jam yang diproyeksikan dalam bentuk webpage dengan kolaborasi [html] [css] dan [js]. Adapun disini saya akan menggunakan 3 jenis tanggalan yakni Masehi, Hijriah Dan Alamanak Jawa. Enjoy It :)";
    const typedTextElement = document.querySelector('.typed-text');

    let index = 0;
    const typingSpeed = 150; // Kecepatan mengetik dalam milidetik (ms)

    function typeWriter() {
        if (index < textToType.length) {
            typedTextElement.innerHTML += textToType.charAt(index);
            index++;
            setTimeout(typeWriter, typingSpeed);
        }
    }

    // Jalankan fungsi saat halaman dimuat
    document.addEventListener("DOMContentLoaded", () => {
        typeWriter();
    });

    requestAnimationFrame(update);
}
function updateHijriahDanWeton() {
    const tgl = new Date();

    // ==========================================
    // 1. KALKULASI WETON JAWA
    // ==========================================
    const pasaran = ["Legi", "Pahing", "Pon", "Wage", "Kliwon"];

    // Tanggal acuan baku: 1 Januari 1970 adalah Kamis Wage
    // Index pasaran untuk 1 Jan 1970 adalah 3 (Wage) -> urutan: Legi(0), Pahing(1), Pon(2), Wage(3), Kliwon(4)
    const baseDate = new Date(1970, 0, 1);
    const selisihMilidetik = tgl.getTime() - baseDate.getTime();
    const selisihHari = Math.floor(selisihMilidetik / (1000 * 60 * 60 * 24));

    // Rumus mencari indeks pasaran jawa
    let indeksPasaran = (selisihHari + 3) % 5;
    if (indeksPasaran < 0) indeksPasaran += 5; // Antisipasi jika ada error nilai negatif

    const namaPasaran = pasaran[indeksPasaran];

    // ==========================================
    // 2. KALKULASI TANGGAL HIJRIAH (Pendekatan Tabular)
    // ==========================================
    const bulanHijriah = [
        "Muharram", "Safar", "Rabi'ul Awwal", "Rabi'ul Akhir",
        "Jumadil Awwal", "Jumadil Akhir", "Rajab", "Sya'ban",
        "Ramadhan", "Syawwal", "Dzulqa'dah", "Dzulhijjah"
    ];

    let jd; // Julian Date
    let y = tgl.getFullYear();
    let m = tgl.getMonth() + 1;
    let d = tgl.getDate();

    if (m <= 2) {
        y -= 1;
        m += 12;
    }

    let a = Math.floor(y / 100);
    let b = 2 - a + Math.floor(a / 4);
    jd = Math.floor(365.25 * (y + 4716)) + Math.floor(30.6001 * (m + 1)) + d + b - 1524.5;

    // Koreksi manual jika ada pergeseran 1-2 hari (bisa disesuaikan jika berbeda dengan hilal resmi)
    // Berdasarkan tanggal di foto (4 Juni 2026), biasanya bertepatan dengan sekitar 18-19 Dzulhijjah 1447 H
    const koreksiHari = 1;
    jd += koreksiHari;

    let z = Math.floor(jd + 0.5);
    let cyc = Math.floor((z - 1948440 - 1) / 10631);
    let r = z - 1948440 - 1 - cyc * 10631;
    let cl = Math.floor((r * 30 + 11) / 10631);
    let h_y = cyc * 30 + cl + 1;
    let h_r = r - Math.floor((cl * 10631 + 14) / 30);
    let h_m = Math.floor((h_r * 30 + 29) / 887);
    let h_d = h_r - Math.floor((h_m * 887 + 1) / 30) + 1;

    // Tampilkan hasil ke Element HTML sesuai ID di screenshot kamu
    document.getElementById("hijriah").innerText = `${h_d} ${bulanHijriah[h_m]} ${h_y} H`;
    document.getElementById("Weton").innerText = `Weton: ${namaPasaran}`;
}

// Panggil fungsi saat web pertama kali dimuat
updateHijriahDanWeton();

// Jika kamu punya fungsi utama setInterval() untuk jam digitalmu,
// pastikan fungsi `updateHijriahDanWeton()` ini dipanggil juga di dalamnya (misal setiap jam/hari) agar selalu update.

update();