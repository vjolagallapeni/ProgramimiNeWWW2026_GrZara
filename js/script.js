const fushaKerkimit = document.getElementById("kerkimi");
const zgjedhjaKategorise = document.getElementById("kategoria");
const butoniTeGjitha = document.getElementById("shfaq-te-gjitha");
const kartelat = document.querySelectorAll(".kartela");
const mesazhiPaRezultate = document.getElementById("pa-rezultate");
const numriRezultateve = document.getElementById("numri-rezultateve");

function filtroKartelat() {
  const teksti = fushaKerkimit.value.trim().toLowerCase();
  const kategoria = zgjedhjaKategorise.value;
  let teDukshme = 0;

  kartelat.forEach(function (kartela) {
    const titulli = kartela.querySelector(".kartela-titulli").textContent.toLowerCase();
    const perputhetTitulli = titulli.includes(teksti);
    const perputhetKategoria = kategoria === "te-gjitha" || kartela.dataset.kategoria === kategoria;

    if (perputhetTitulli && perputhetKategoria) {
      kartela.hidden = false;
      teDukshme++;
    } else {
      kartela.hidden = true;
    }
  });

  mesazhiPaRezultate.hidden = teDukshme > 0;
  numriRezultateve.textContent = "Po shfaqen " + teDukshme + " nga " + kartelat.length + " produkte";
}

function shfaqTeGjitha() {
  fushaKerkimit.value = "";
  zgjedhjaKategorise.value = "te-gjitha";
  filtroKartelat();
  fushaKerkimit.focus();
}

if (fushaKerkimit && zgjedhjaKategorise) {
  fushaKerkimit.addEventListener("input", filtroKartelat);
  zgjedhjaKategorise.addEventListener("change", filtroKartelat);
  butoniTeGjitha.addEventListener("click", shfaqTeGjitha);
  filtroKartelat();
}

const formulari = document.getElementById("formulari");

function shfaqGabim(fusha, mesazhi) {
  const elementiGabimit = document.getElementById("gabim-" + fusha.id);
  elementiGabimit.textContent = mesazhi;
  if (mesazhi) {
    fusha.classList.add("i-pavlefshem");
    fusha.setAttribute("aria-invalid", "true");
  } else {
    fusha.classList.remove("i-pavlefshem");
    fusha.removeAttribute("aria-invalid");
  }
}

function kontrolloFormularin() {
  const emri = document.getElementById("emri");
  const email = document.getElementById("email");
  const arsyeja = document.getElementById("arsyeja");
  const porosia = document.getElementById("porosia");
  const mesazhi = document.getElementById("mesazhi");
  let iVlefshem = true;

  if (emri.value.trim().length < 3) {
    shfaqGabim(emri, "Emri duhet te kete te pakten 3 karaktere.");
    iVlefshem = false;
  } else {
    shfaqGabim(emri, "");
  }

  const formatiEmail = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i;
  if (!formatiEmail.test(email.value.trim())) {
    shfaqGabim(email, "Shkruani nje email te vlefshem, p.sh. emri@shembull.com.");
    iVlefshem = false;
  } else {
    shfaqGabim(email, "");
  }

  if (arsyeja.value === "") {
    shfaqGabim(arsyeja, "Zgjidhni arsyen e kontaktit.");
    iVlefshem = false;
  } else {
    shfaqGabim(arsyeja, "");
  }

  const kerkonPorosi = arsyeja.value === "porosi" || arsyeja.value === "kthim";
  const formatiPorosise = /^ZR-\d{4}$/i;
  if (kerkonPorosi && !formatiPorosise.test(porosia.value.trim())) {
    shfaqGabim(porosia, "Per porosi ose kthim shkruani numrin ne formatin ZR-1234.");
    iVlefshem = false;
  } else if (porosia.value.trim() !== "" && !formatiPorosise.test(porosia.value.trim())) {
    shfaqGabim(porosia, "Numri i porosise duhet te jete ne formatin ZR-1234.");
    iVlefshem = false;
  } else {
    shfaqGabim(porosia, "");
  }

  if (mesazhi.value.trim().length < 10) {
    shfaqGabim(mesazhi, "Mesazhi duhet te kete te pakten 10 karaktere.");
    iVlefshem = false;
  } else {
    shfaqGabim(mesazhi, "");
  }

  return iVlefshem;
}

function shfaqPermbledhjen() {
  const arsyeja = document.getElementById("arsyeja");
  const teDhenat = [
    ["Emri", document.getElementById("emri").value.trim()],
    ["Email", document.getElementById("email").value.trim()],
    ["Arsyeja", arsyeja.options[arsyeja.selectedIndex].text],
    ["Porosia", document.getElementById("porosia").value.trim().toUpperCase() || "-"],
    ["Mesazhi", document.getElementById("mesazhi").value.trim()]
  ];

  const lista = document.getElementById("te-dhenat");
  lista.innerHTML = "";
  teDhenat.forEach(function (rreshti) {
    const termi = document.createElement("dt");
    termi.textContent = rreshti[0];
    const vlera = document.createElement("dd");
    vlera.textContent = rreshti[1];
    lista.append(termi, vlera);
  });

  const permbledhja = document.getElementById("permbledhja");
  permbledhja.hidden = false;
  permbledhja.focus();
}

if (formulari) {
  formulari.addEventListener("submit", function (ngjarja) {
    ngjarja.preventDefault();
    document.getElementById("permbledhja").hidden = true;

    if (kontrolloFormularin()) {
      shfaqPermbledhjen();
      formulari.reset();
    } else {
      const fushaEPare = formulari.querySelector(".i-pavlefshem");
      if (fushaEPare) {
        fushaEPare.focus();
      }
    }
  });
}

const listaPreferuarave = document.getElementById("lista-preferuarave");
const numriPreferuarave = document.getElementById("numri-preferuarave");
const listaBosh = document.getElementById("lista-bosh");
const totaliPreferuarave = document.getElementById("totali-preferuarave");
const shumaPreferuarave = document.getElementById("shuma-preferuarave");
const tePreferuarat = [];

function gjejKartelen(id) {
  return document.querySelector('.kartela[data-id="' + id + '"]');
}

function perditesoListen() {
  listaPreferuarave.innerHTML = "";
  let shuma = 0;

  tePreferuarat.forEach(function (produkti) {
    const rreshti = document.createElement("li");
    const emri = document.createElement("span");
    emri.textContent = produkti.titulli + " - " + produkti.cmimi + " €";

    const butoniHiq = document.createElement("button");
    butoniHiq.type = "button";
    butoniHiq.textContent = "Hiq";
    butoniHiq.setAttribute("aria-label", "Hiq " + produkti.titulli + " nga te preferuarat");
    butoniHiq.addEventListener("click", function () {
      hiqNgaTePreferuarat(produkti.id);
    });

    rreshti.append(emri, butoniHiq);
    listaPreferuarave.append(rreshti);
    shuma += produkti.cmimi;
  });

  numriPreferuarave.textContent = tePreferuarat.length;
  listaBosh.hidden = tePreferuarat.length > 0;
  totaliPreferuarave.hidden = tePreferuarat.length === 0;
  shumaPreferuarave.textContent = shuma + " €";
}

function shtoNeTePreferuarat(kartela) {
  tePreferuarat.push({
    id: kartela.dataset.id,
    titulli: kartela.querySelector(".kartela-titulli").textContent,
    cmimi: parseFloat(kartela.querySelector(".cmimi").textContent)
  });
  perditesoButonin(kartela, true);
  perditesoListen();
}

function hiqNgaTePreferuarat(id) {
  const indeksi = tePreferuarat.findIndex(function (produkti) {
    return produkti.id === id;
  });
  if (indeksi !== -1) {
    tePreferuarat.splice(indeksi, 1);
  }
  perditesoButonin(gjejKartelen(id), false);
  perditesoListen();
}

function perditesoButonin(kartela, eshteShtuar) {
  const butoni = kartela.querySelector(".buton-preferuar");
  butoni.setAttribute("aria-pressed", eshteShtuar ? "true" : "false");
  butoni.textContent = eshteShtuar ? "Hiq nga te preferuarat" : "Shto te te preferuarat";
}

if (listaPreferuarave) {
  kartelat.forEach(function (kartela) {
    kartela.querySelector(".buton-preferuar").addEventListener("click", function () {
      const id = kartela.dataset.id;
      const eshteNeListe = tePreferuarat.some(function (produkti) {
        return produkti.id === id;
      });
      if (eshteNeListe) {
        hiqNgaTePreferuarat(id);
      } else {
        shtoNeTePreferuarat(kartela);
      }
    });
  });
  perditesoListen();
}
