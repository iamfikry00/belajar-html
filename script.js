const projects = [
  { judul: "Project 1", deskripsi: "Deskripsi project pertama saya." },
  { judul: "Project 2", deskripsi: "Deskripsi project kedua saya." },
  { judul: "Project 3", deskripsi: "Deskripsi project ketiga saya." },
  { judul: "Project 4", deskripsi: "Baru ditambah dari JS." }
];

const list = document.getElementById("project-list");

list.innerHTML = projects.map(function(p) {
  return `
    <div class="col-md-4 mb-3">
      <article class="card p-3">
        <h3>${p.judul}</h3>
        <p>${p.deskripsi}</p>
        <button class="btn btn-success">Lihat</button>
      </article>
    </div>
  `;
}).join("");

const tombol = document.querySelectorAll(".btn");

tombol.forEach(function(btn) {
  btn.addEventListener("click", function() {
    const judul = btn.parentElement.querySelector("h3").textContent;
    alert(`Kamu klik ${judul}`);
    btn.textContent = "Sudah Diklik";
  });
});