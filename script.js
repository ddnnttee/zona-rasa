let selectedHubungan = null;

// PILIH HUBUNGAN
const hubunganButtons = document.querySelectorAll(".hubungan-btn");
hubunganButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    hubunganButtons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    selectedHubungan = btn.dataset.target;

    // Reset program dropdown active kalau pilih hubungan dari hero
    programButtons.forEach(b => b.classList.remove("active"));
  });
});

// RESET tombol aktif hubungan dan pilihan
function resetActiveHubungan() {
  hubunganButtons.forEach(b => b.classList.remove("active"));
  selectedHubungan = null;
}

// TELUSURI ZONA
const telusuriBtn = document.getElementById("telusuri-btn");
telusuriBtn.addEventListener("click", () => {
  if (!selectedHubungan) {
    alert("Pilih jenis hubungan terlebih dahulu.");
    return;
  }
  tampilkanSection(selectedHubungan);
});

// EXPLORE BUTTON (MINI NAV)
const exploreBtn = document.getElementById("explore-btn");
if (exploreBtn) {
  exploreBtn.addEventListener("click", () => {
    tampilkanSection(null); // Tutup semua section, tampilkan hero
    resetActiveHubungan();
    programButtons.forEach(b => b.classList.remove("active"));
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

// PROGRAM DROPDOWN BUTTONS
const programButtons = document.querySelectorAll(".program-btn[data-section]");
programButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    programButtons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    resetActiveHubungan(); // Reset tombol hubungan saat pilih dari dropdown
    const sectionId = btn.dataset.section;
    tampilkanSection(sectionId);
  });
});

// TOMBOL ARTIKEL (MINI NAV)
const artikelBtn = document.getElementById("artikel-btn");
if (artikelBtn) {
  artikelBtn.addEventListener("click", () => {
    programButtons.forEach(b => b.classList.remove("active"));
    resetActiveHubungan();
    tampilkanSection("artikel");
  });
};

// TAMPILKAN SECTION TERTENTU, SEMBUNYIKAN LAINNYA
function tampilkanSection(id) {
  const allSections = ["hts", "situationship", "fwb", "pacaran", "artikel"];
  allSections.forEach(secId => {
    const el = document.getElementById(secId);
    if (el) el.classList.remove("show");
  });

  const hero = document.getElementById("hero");

  if (id) {
    const target = document.getElementById(id);
    if (target) {
      target.classList.add("show");
      if (hero) hero.style.display = "none"; // sembunyikan hero saat tampil section
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  } else {
    // Jika id null atau kosong, sembunyikan semua section dan munculkan hero
    if (hero) hero.style.display = "block";
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}