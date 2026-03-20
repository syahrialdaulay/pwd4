// ambil tombol
const toggleDark = document.getElementById("toggleDark");

// ======================
// LOAD SAAT HALAMAN DIBUKA
// ======================
if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark");
  toggleDark.textContent = "☀️";
} else {
  toggleDark.textContent = "🌙";
}

// ======================
// KLIK TOMBOL
// ======================
toggleDark.addEventListener("click", () => {
  document.body.classList.toggle("dark");

  if (document.body.classList.contains("dark")) {
    localStorage.setItem("theme", "dark");
    toggleDark.textContent = "☀️";
  } else {
    localStorage.setItem("theme", "light");
    toggleDark.textContent = "🌙";
  }
});