const dataWilayah = {
  "Jawa Timur": {
    "Surabaya": ["Tegalsari", "Wonokromo", "Genteng"],
    "Malang": ["Lowokwaru", "Blimbing", "Klojen"]
  },
  "Jawa Tengah": {
    "Semarang": ["Tembalang", "Pedurungan", "Banyumanik"],
    "Solo": ["Laweyan", "Banjarsari", "Serengan"]
  }
};

const provinsiSelect = document.getElementById("provinsi");
const kabupatenSelect = document.getElementById("kabupaten");
const kecamatanSelect = document.getElementById("kecamatan");

// Isi dropdown provinsi
for (let provinsi in dataWilayah) {
  const option = document.createElement("option");
  option.value = provinsi;
  option.textContent = provinsi;
  provinsiSelect.appendChild(option);
}

// Ketika provinsi dipilih
provinsiSelect.addEventListener("change", function() {
  kabupatenSelect.innerHTML = "<option value=''>-- Pilih Kabupaten/Kota --</option>";
  kecamatanSelect.innerHTML = "<option value=''>-- Pilih Kecamatan --</option>";

  const kabupatenList = dataWilayah[this.value];
  if (kabupatenList) {
    for (let kabupaten in kabupatenList) {
      const option = document.createElement("option");
      option.value = kabupaten;
      option.textContent = kabupaten;
      kabupatenSelect.appendChild(option);
    }
  }
});

// Ketika kabupaten dipilih
kabupatenSelect.addEventListener("change", function() {
  kecamatanSelect.innerHTML = "<option value=''>-- Pilih Kecamatan --</option>";

  const provinsiTerpilih = provinsiSelect.value;
  const kabupatenTerpilih = this.value;

  const kecamatanList = dataWilayah[provinsiTerpilih][kabupatenTerpilih];
  if (kecamatanList) {
    kecamatanList.forEach(kec => {
      const option = document.createElement("option");
      option.value = kec;
      option.textContent = kec;
      kecamatanSelect.appendChild(option);
    });
  }
});
