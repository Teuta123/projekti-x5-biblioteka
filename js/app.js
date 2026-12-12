// =============================================================
// Biblioteka e Shkollës – logjika e aplikacionit
// Të dhënat ruhen si varg objektesh dhe mbahen në localStorage.
// =============================================================

const CELESI = "biblioteka_librat";      // emri i të dhënave në localStorage
const VITI_TANI = new Date().getFullYear();

const KATEGORITE = ["Roman", "Poezi", "Shkencë", "Programim", "Histori", "Për fëmijë"];

// Të dhëna fiktive për herën e parë që hapet aplikacioni
const LIBRAT_FILLESTARE = [
  { id: 1, titulli: "Kështjella", autori: "Ismail Kadare", kategoria: "Roman", isbn: "", viti: 1970, kopje: 3 },
  { id: 2, titulli: "Lahuta e Malcís", autori: "Gjergj Fishta", kategoria: "Poezi", isbn: "", viti: 1937, kopje: 1 },
  { id: 3, titulli: "Eloquent JavaScript", autori: "Marijn Haverbeke", kategoria: "Programim", isbn: "9781593279509", viti: 2018, kopje: 2 },
  { id: 4, titulli: "Bazat e fizikës", autori: "Arben Hoxha", kategoria: "Shkencë", isbn: "", viti: 2015, kopje: 4 },
  { id: 5, titulli: "Përrallat e gjyshes", autori: "Drita Berisha", kategoria: "Për fëmijë", isbn: "", viti: 2020, kopje: 2 }
];

let librat = ngarkoLibrat();
let idNeNdryshim = null;                 // null = po shtojmë, numër = po ndryshojmë

// ---------- Elementet e faqes ----------
const forma = document.getElementById("forma");
const fTitulli = document.getElementById("titulli");
const fAutori = document.getElementById("autori");
const fKategoria = document.getElementById("kategoria");
const fIsbn = document.getElementById("isbn");
const fViti = document.getElementById("viti");
const fKopje = document.getElementById("kopje");
const mesazhi = document.getElementById("mesazhi");
const kerko = document.getElementById("kerko");
const filtriKategoria = document.getElementById("filtri-kategoria");
const lista = document.getElementById("lista");

// ---------- localStorage ----------
function ngarkoLibrat() {
  const teDhenat = localStorage.getItem(CELESI);
  if (teDhenat === null) return [...LIBRAT_FILLESTARE];
  try {
    return JSON.parse(teDhenat);
  } catch {
    return [...LIBRAT_FILLESTARE];      // nëse të dhënat janë prishur
  }
}

function ruajLibrat() {
  localStorage.setItem(CELESI, JSON.stringify(librat));
}

// ---------- Kategoritë në listat zgjedhëse ----------
function mbushKategorite() {
  fKategoria.innerHTML = "";
  filtriKategoria.innerHTML = "";
  shtoOpsion(fKategoria, "", "– zgjidh –");
  shtoOpsion(filtriKategoria, "", "Të gjitha kategoritë");
  for (const k of KATEGORITE) {
    shtoOpsion(fKategoria, k, k);
    shtoOpsion(filtriKategoria, k, k);
  }
}

function shtoOpsion(select, vlera, teksti) {
  const opsioni = document.createElement("option");
  opsioni.value = vlera;
  opsioni.textContent = teksti;
  select.appendChild(opsioni);
}

// ---------- Shfaqja e librave ----------
function shfaqLibrat() {
  const teksti = kerko.value.trim().toLowerCase();
  const kategoria = filtriKategoria.value;

  // Kërkimi dhe filtrimi
  const teFiltruar = librat.filter(libri => {
    const perputhetTeksti = libri.titulli.toLowerCase().includes(teksti) ||
                            libri.autori.toLowerCase().includes(teksti);
    const perputhetKategoria = kategoria === "" || libri.kategoria === kategoria;
    return perputhetTeksti && perputhetKategoria;
  });

  // Renditja sipas titullit
  teFiltruar.sort((a, b) => a.titulli.localeCompare(b.titulli, "sq"));

  lista.innerHTML = "";
  for (const libri of teFiltruar) {
    const rreshti = document.createElement("tr");
    // textContent (jo innerHTML), që teksti i përdoruesit të mos ekzekutohet si kod
    for (const vlera of [libri.titulli, libri.autori, libri.kategoria, libri.viti || "–", libri.kopje]) {
      const qeliza = document.createElement("td");
      qeliza.textContent = vlera;
      rreshti.appendChild(qeliza);
    }

    const veprimet = document.createElement("td");
    veprimet.className = "veprimet";

    const bNdrysho = document.createElement("button");
    bNdrysho.textContent = "Ndrysho";
    bNdrysho.className = "vogel dyte";
    bNdrysho.addEventListener("click", () => filloNdryshimin(libri.id));

    const bFshij = document.createElement("button");
    bFshij.textContent = "Fshij";
    bFshij.className = "vogel fshij";
    bFshij.addEventListener("click", () => fshijLibrin(libri.id));

    veprimet.append(bNdrysho, bFshij);
    rreshti.appendChild(veprimet);
    lista.appendChild(rreshti);
  }

  document.getElementById("bosh").hidden = teFiltruar.length > 0;
  shfaqStatistikat();
}

// ---------- Statistikat ----------
function shfaqStatistikat() {
  let kopjeGjithsej = 0;
  let mevjetri = null;
  for (const libri of librat) {
    kopjeGjithsej += libri.kopje;
    if (libri.viti && (mevjetri === null || libri.viti < mevjetri.viti)) {
      mevjetri = libri;
    }
  }
  const mesatarja = librat.length > 0 ? kopjeGjithsej / librat.length : 0;

  document.getElementById("stat-libra").textContent = librat.length;
  document.getElementById("stat-kopje").textContent = kopjeGjithsej;
  document.getElementById("stat-mesatarja").textContent = mesatarja.toFixed(1);
  document.getElementById("stat-vjetri").textContent = mevjetri ? mevjetri.viti : "–";
}

// ---------- Validimi ----------
function validoFormen() {
  const gabimet = [];
  document.querySelectorAll("#forma input").forEach(f => f.classList.remove("gabim"));

  const titulli = fTitulli.value.trim();
  const autori = fAutori.value.trim();
  const isbn = fIsbn.value.trim();
  const viti = fViti.value.trim();
  const kopje = fKopje.value.trim();

  if (titulli.length < 2) {
    gabimet.push("Titulli duhet të ketë së paku 2 shenja.");
    fTitulli.classList.add("gabim");
  }
  if (autori.length < 2) {
    gabimet.push("Shkruaj autorin (së paku 2 shenja).");
    fAutori.classList.add("gabim");
  }
  if (fKategoria.value === "") {
    gabimet.push("Zgjidh kategorinë.");
  }
  if (isbn !== "" && !/^\d{13}$/.test(isbn)) {
    gabimet.push("ISBN duhet të ketë saktësisht 13 shifra.");
    fIsbn.classList.add("gabim");
  } else if (isbn !== "" && librat.some(l => l.isbn === isbn && l.id !== idNeNdryshim)) {
    gabimet.push("Ky ISBN ekziston te një libër tjetër.");
    fIsbn.classList.add("gabim");
  }
  if (viti !== "" && (!Number.isInteger(Number(viti)) || Number(viti) < 1000 || Number(viti) > VITI_TANI)) {
    gabimet.push(`Viti duhet të jetë nga 1000 deri në ${VITI_TANI}.`);
    fViti.classList.add("gabim");
  }
  if (!Number.isInteger(Number(kopje)) || kopje === "" || Number(kopje) < 0 || Number(kopje) > 50) {
    gabimet.push("Kopjet duhet të jenë numër i plotë nga 0 deri në 50.");
    fKopje.classList.add("gabim");
  }
  return gabimet;
}

// ---------- Shtimi dhe ndryshimi ----------
forma.addEventListener("submit", ngjarja => {
  ngjarja.preventDefault();

  const gabimet = validoFormen();
  if (gabimet.length > 0) {
    trego(gabimet.join("\n"), "gabim");
    return;
  }

  const libri = {
    titulli: fTitulli.value.trim(),
    autori: fAutori.value.trim(),
    kategoria: fKategoria.value,
    isbn: fIsbn.value.trim(),
    viti: fViti.value ? Number(fViti.value) : null,
    kopje: Number(fKopje.value)
  };

  if (idNeNdryshim === null) {
    libri.id = Date.now();               // ID unike nga koha
    librat.push(libri);
    trego(`Libri „${libri.titulli}“ u shtua.`, "sukses");
  } else {
    const indeksi = librat.findIndex(l => l.id === idNeNdryshim);
    librat[indeksi] = { ...libri, id: idNeNdryshim };
    trego(`Libri „${libri.titulli}“ u ndryshua.`, "sukses");
  }

  ruajLibrat();
  pastroFormen();
  shfaqLibrat();
});

function filloNdryshimin(id) {
  const libri = librat.find(l => l.id === id);
  idNeNdryshim = id;
  fTitulli.value = libri.titulli;
  fAutori.value = libri.autori;
  fKategoria.value = libri.kategoria;
  fIsbn.value = libri.isbn;
  fViti.value = libri.viti || "";
  fKopje.value = libri.kopje;
  document.getElementById("titulli-formes").textContent = "Ndrysho librin";
  document.getElementById("anulo").hidden = false;
  trego("", "");
  fTitulli.focus();
}

function pastroFormen() {
  forma.reset();
  fKopje.value = 1;
  idNeNdryshim = null;
  document.getElementById("titulli-formes").textContent = "Shto libër";
  document.getElementById("anulo").hidden = true;
  document.querySelectorAll("#forma input").forEach(f => f.classList.remove("gabim"));
}

document.getElementById("anulo").addEventListener("click", () => {
  pastroFormen();
  trego("", "");
});

// ---------- Fshirja ----------
function fshijLibrin(id) {
  const libri = librat.find(l => l.id === id);
  if (!confirm(`Ta fshij librin „${libri.titulli}“?`)) return;
  librat = librat.filter(l => l.id !== id);
  if (idNeNdryshim === id) pastroFormen();
  ruajLibrat();
  shfaqLibrat();
  trego(`Libri „${libri.titulli}“ u fshi.`, "sukses");
}

// ---------- Mesazhet ----------
function trego(teksti, lloji) {
  mesazhi.textContent = teksti;
  mesazhi.className = lloji;
}

// ---------- Fillimi ----------
kerko.addEventListener("input", shfaqLibrat);
filtriKategoria.addEventListener("change", shfaqLibrat);

mbushKategorite();
shfaqLibrat();
