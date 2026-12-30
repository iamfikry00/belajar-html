let projects = JSON.parse(localStorage.getItem("projects")) || [
  { judul: "Project 1", deskripsi: "Deskripsi project pertama saya." },
  { judul: "Project 2", deskripsi: "Deskripsi project kedua saya." },
  { judul: "Project 3", deskripsi: "Deskripsi project ketiga saya." },
  { judul: "Project 4", deskripsi: "Baru ditambah dari JS." }
];

const list = document.getElementById("project-list");

function render() {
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

  const tombol = document.querySelectorAll(".btn-success");
  tombol.forEach(function(btn) {
    btn.addEventListener("click", function() {
      const judul = btn.parentElement.querySelector("h3").textContent;
      alert(`Kamu klik ${judul}`);
      btn.textContent = "Sudah Diklik";
    });
  });
}

render();

const form = document.getElementById("form-project");

form.addEventListener("submit", function(e) {
  e.preventDefault();

  const judul = document.getElementById("input-judul").value;
  const deskripsi = document.getElementById("input-deskripsi").value;

  projects.push({ judul: judul, deskripsi: deskripsi });
  localStorage.setItem("projects", JSON.stringify(projects));
  render();
  form.reset();
});