// ======= DATA CONTOH (sample) =======
// Struktur:
// data = {
//   "Provinsi A": {
//     "Kota/Kabupaten 1": {
//       "Kecamatan A": { kodepos: "xxxxx", info: "keterangan optional" },
//       ...
//     },
//     ...
//   },
//   ...
// }

const dataKodepos = {
  "Jawa Timur": {
    "Surabaya": {
      "Wonokromo": { kodepos: "60245", info: "Surabaya - Wonokromo" },
      "Gubeng": { kodepos: "60281", info: "Surabaya - Gubeng" },
      "Sukolilo": { kodepos: "60111", info: "Surabaya - Sukolilo" }
    },
    "Malang": {
      "Klojen": { kodepos: "65111", info: "Malang - Klojen" },
      "Blimbing": { kodepos: "65126", info: "Malang - Blimbing" }
    }
  },
  "DKI Jakarta": {
    "Jakarta Selatan": {
      "Tebet": { kodepos: "12810", info: "Jakarta Selatan - Tebet" },
      "Cilandak": { kodepos: "12430", info: "Jakarta Selatan - Cilandak" }
    },
    "Jakarta Pusat": {
      "Gambir": { kodepos: "10110", info: "Jakarta Pusat - Gambir" },
      "Menteng": { kodepos: "10310", info: "Jakarta Pusat - Menteng" }
    }
  },
  "Jawa Barat": {
    "Bandung": {
      "Coblong": { kodepos: "40135", info: "Bandung - Coblong" },
      "Lengkong": { kodepos: "40263", info: "Bandung - Lengkong" }
    },
    "Bekasi": {
      "Bekasi Selatan": { kodepos: "17141", info: "Bekasi - Bekasi Selatan" },
      "Bekasi Barat": { kodepos: "17113", info: "Bekasi - Bekasi Barat" }
    }
  }
};

// ======= ELEMNTS =======
const provinsiEl = document.getElementById("provinsi");
const kotaEl = document.getElementById("kota");
const kecamatanEl = document.getElementById("kecamatan");
const form = document.getElementById("form");
const hasilEl = document.getElementById("hasil");
const resetBtn = document.getElementById("resetBtn");

// ======= ISI OPTION PROVINSI =======
function populateProvinsi() {
  const provList = Object.keys(dataKodepos).sort();
  provList.forEach(prov => {
    const opt = document.createElement("option");
    opt.value = prov;
    opt.textContent = prov;
    provinsiEl.appendChild(opt);
  });
}

// ======= KOSONGKAN SELECT =======
function resetSelect(selectEl, placeholder) {
  selectEl.innerHTML = "";
  const opt = document.createElement("option");
  opt.value = "";
  opt.textContent = placeholder;
  selectEl.appendChild(opt);
  selectEl.disabled = true;
}

// ======= HANDLE PROVINSI CHANGE =======
provinsiEl.addEventListener("change", () => {
  resetSelect(kotaEl, "-- Pilih Kabupaten/Kota --");
  resetSelect(kecamatanEl, "-- Pilih Kecamatan --");
  hasilEl.innerHTML = "";

  const prov = provinsiEl.value;
  if (!prov) return;

  const kotaList = Object.keys(dataKodepos[prov]).sort();
  kotaList.forEach(kota => {
    const opt = document.createElement("option");
    opt.value = kota;
    opt.textContent = kota;
    kotaEl.appendChild(opt);
  });
  kotaEl.disabled = false;
});

// ======= HANDLE KOTA CHANGE =======
kotaEl.addEventListener("change", () => {
  resetSelect(kecamatanEl, "-- Pilih Kecamatan --");
  hasilEl.innerHTML = "";

  const prov = provinsiEl.value;
  const kota = kotaEl.value;
  if (!kota) return;

  const kecList = Object.keys(dataKodepos[prov][kota]).sort();
  kecList.forEach(kec => {
    const opt = document.createElement("option");
    opt.value = kec;
    opt.textContent = kec;
    kecamatanEl.appendChild(opt);
  });
  kecamatanEl.disabled = false;
});

// ======= SUBMIT / CARI =======
form.addEventListener("submit", (e) => {
  e.preventDefault();
  hasilEl.innerHTML = "";

  const prov = provinsiEl.value;
  const kota = kotaEl.value;
  const kec = kecamatanEl.value;

  // VALIDASI
  if (!prov || !kota || !kec) {
    hasilEl.innerHTML = `<div class="result-item" style="color:#b91c1c">⚠️ Mohon isi semua kolom terlebih dahulu.</div>`;
    return;
  }

  const entry = dataKodepos[prov][kota][kec];
  if (!entry) {
    hasilEl.innerHTML = `<div class="result-item">Data tidak ditemukan untuk kombinasi yang dipilih.</div>`;
    return;
  }

  // TAMPILKAN HASIL
  hasilEl.innerHTML = `
    <div class="result-title">Hasil Pencarian</div>
    <div class="result-item"><strong>Provinsi:</strong> ${prov}</div>
    <div class="result-item"><strong>Kab/Kota:</strong> ${kota}</div>
    <div class="result-item"><strong>Kecamatan:</strong> ${kec}</div>
    <div class="result-item"><strong>Kode Pos:</strong> ${entry.kodepos}</div>
    <div class="result-item"><strong>Info:</strong> ${entry.info || "-"}</div>
  `;
});

// ======= RESET BUTTON =======
resetBtn.addEventListener("click", () => {
  form.reset();
  resetSelect(kotaEl, "-- Pilih Kabupaten/Kota --");
  resetSelect(kecamatanEl, "-- Pilih Kecamatan --");
  hasilEl.innerHTML = "";
});

// ======= INISIALISASI =======
populateProvinsi();
