// =================================
// 1. KONFIGURASI SUPABASE
// =================================

const SUPABASE_URL = "https://slgrwzcwebckevgljunu.supabase.co/rest/v1/";

const SUPABASE_KEY = "sb_publishable_Q_5WIWLDZvTFWyK_j54Keg_60XXnL4b";

const supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

// =================================
// 2. MENGIRIM KOMENTAR
// =================================

const form = document.getElementById("formKomentar");

form.addEventListener("submit", async function (e) {
  e.preventDefault();

  const nama = document.getElementById("nama").value.trim();
  const komentar = document.getElementById("komentar").value.trim();

  const tombol = document.getElementById("btnKirim");
  const pesan = document.getElementById("pesan");

  if (nama.length < 2 || komentar.length < 1) {
    pesan.textContent = "Nama atau komentar tidak valid.";
    return;
  }

  tombol.disabled = true;
  tombol.textContent = "Mengirim...";

  const { data, error } = await supabaseClient.from("komentar_tamu").insert([
    {
      nama: nama,
      komentar: komentar,
    },
  ]);

  if (error) {
    pesan.textContent = "Gagal mengirim komentar.";

    console.error(error);
  } else {
    pesan.textContent = "Komentar berhasil dikirim!";

    form.reset();

    tampilkanKomentar();
  }

  tombol.disabled = false;
  tombol.textContent = "Kirim Komentar";
});

// =================================
// 3. MENAMPILKAN KOMENTAR
// =================================

async function tampilkanKomentar() {
  const daftar = document.getElementById("daftarKomentar");

  daftar.textContent = "Memuat komentar...";

  const { data, error } = await supabaseClient
    .from("komentar_tamu")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    daftar.textContent = "Gagal mengambil komentar.";

    console.error(error);

    return;
  }

  daftar.replaceChildren();

  if (data.length === 0) {
    daftar.textContent = "Belum ada komentar.";

    return;
  }

  data.forEach(function (item) {
    const card = document.createElement("div");
    card.className = "komentar";

    const nama = document.createElement("h3");
    nama.textContent = item.nama;

    const isi = document.createElement("p");
    isi.textContent = item.komentar;

    const tanggal = document.createElement("small");

    tanggal.textContent = new Date(item.created_at).toLocaleString("id-ID");

    card.append(nama, isi, tanggal);

    daftar.appendChild(card);
  });
}

// =================================
// 4. JALANKAN SAAT WEBSITE DIBUKA
// =================================

tampilkanKomentar();
