console.log("Halo dari JavaScript");
// alert("Halo Alik, JavaScript jalan!");


const nama = "Alik Muhammad Fikri";
let umur = 20;
let isDeveloper = true;

console.log(nama);
console.log(umur);
console.log(isDeveloper);
console.log("Halo, nama saya " + nama);

let tahunLahir = 2026 - umur;
let tahunDepan = umur + 1;

console.log(`Saya lahir tahun ${tahunLahir}`);
console.log(`Tahun depan umur saya ${tahunDepan}`);
console.log(umur >= 17);


if (umur >= 17) {
  console.log("Sudah dewasa, bisa bikin KTP");
} else {
  console.log("Masih di bawah umur");
}

if (isDeveloper) {
  console.log(`${nama} adalah developer`);
}

const skills = ["HTML", "CSS", "JavaScript", "TypeScript"];

console.log(skills[0]);
console.log(`Total skills: ${skills.length}`);

for (let i = 0; i < skills.length; i++) {
  console.log(`${i + 1}. ${skills[i]}`);
}

function sapa(namaOrang) {
  return `Halo ${namaOrang}, selamat belajar JavaScript!`;
}

console.log(sapa("Alik"));
console.log(sapa("Budi"));

function tambah(a, b) {
  return a + b;
}

console.log(tambah(10, 5));
console.log(tambah(umur, 10));

const profil = {
  nama: "Alik Muhammad Fikri",
  umur: 20,
  pekerjaan: "Fullstack Developer",
  skills: ["HTML", "CSS", "JavaScript"]
};

console.log(profil.nama);
console.log(profil.pekerjaan);
console.log(profil.skills[2]);



const tombol = document.querySelectorAll(".btn");

tombol.forEach(function(btn) {
  btn.addEventListener("click", function() {
    const judul = btn.parentElement.querySelector("h3").textContent;
    alert(`Kamu klik ${judul}`);
    btn.textContent = "Sudah Diklik";
  });
});