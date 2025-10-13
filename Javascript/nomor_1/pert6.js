
const namaMahasiswa = [
  "Maleka",
  "Angela",
  "Jorel",
  "Reiden Shogun",
];

const inputNama = document.getElementById("nama");
const namaList = document.getElementById("namaList");

inputNama.addEventListener("input", () => {
  const query = inputNama.value.toLowerCase();
  namaList.innerHTML = "";

  if (query.length === 0) return;

  const filtered = namaMahasiswa.filter(nama =>
    nama.toLowerCase().includes(query)
  );

  filtered.forEach(nama => {
    const div = document.createElement("div");
    div.textContent = nama;
    div.addEventListener("click", () => {
      inputNama.value = nama;
      namaList.innerHTML = "";
    });
    namaList.appendChild(div);
  });
});


document.addEventListener("click", (e) => {
  if (e.target !== inputNama) {
    namaList.innerHTML = "";
  }
});

const form = document.querySelector("form");

form.addEventListener("submit", (e) => {
  e.preventDefault(); 
  const nama = inputNama.value.trim();
  const nim = document.getElementById("nim").value.trim();
  const matkul = document.getElementById("matkul").value;
  const dosen = document.getElementById("dosen").value;

  if (!nama || !nim || !matkul || !dosen) {
    alert("⚠️ Semua kolom harus diisi sebelum mengirim!");
    return;
  }

 
  alert("✅ Registrasi berhasil dikirim!");
  form.reset();
  });
