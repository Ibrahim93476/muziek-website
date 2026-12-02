function vind(selector) {
  return document.querySelector(selector);
}

/* Donker en licht thema, onthouden op alle pagina's */
const themeKnop = vind("#themeKnop");

function zetThema(donker) {
  document.body.classList.toggle("dark", donker);
  themeKnop.textContent = donker ? "Licht" : "Donker";
  themeKnop.setAttribute("aria-pressed", donker ? "true" : "false");
}

try {
  zetThema(localStorage.getItem("thema") === "donker");
} catch (fout) {
  zetThema(false);
}

themeKnop.addEventListener("click", function () {
  const donker = !document.body.classList.contains("dark");
  zetThema(donker);
  try {
    localStorage.setItem("thema", donker ? "donker" : "licht");
  } catch (fout) {
    /* opslaan lukt niet, de knop werkt nog steeds */
  }
});

/* Home: willekeurig nummer */
const randomKnop = vind("#randomKnop");
const randomUitkomst = vind("#randomUitkomst");

if (randomKnop) {
  randomKnop.addEventListener("click", function () {
    const links = document.querySelectorAll(".nummer a");
    const gekozen = links[Math.floor(Math.random() * links.length)];
    randomUitkomst.textContent = "";
    const nieuweLink = document.createElement("a");
    nieuweLink.href = gekozen.href;
    nieuweLink.target = "_blank";
    nieuweLink.rel = "noopener";
    nieuweLink.textContent = gekozen.textContent;
    randomUitkomst.append("Luister naar: ", nieuweLink);
  });
}

/* Galerij: zes afbeeldingen, vergroten en downloaden */
const fotos = [
  { titel: "Europapa", kleur: "#1b3f9b" },
  { titel: "Trafik!", kleur: "#d7263d" },
  { titel: "Mayo, No Fries!", kleur: "#c98a00" },
  { titel: "Bus Gemist", kleur: "#0f7b6c" },
  { titel: "Albino", kleur: "#6a3fb5" },
  { titel: "Fryslân", kleur: "#1b3f9b" }
];

function maakAfbeelding(titel, kleur) {
  const svg =
    '<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400" viewBox="0 0 600 400">' +
    '<rect width="600" height="400" fill="' + kleur + '"/>' +
    '<g fill="#ffffff" opacity="0.16">' +
    '<rect x="-100" y="60" width="800" height="46" transform="rotate(-20 300 200)"/>' +
    '<rect x="-100" y="150" width="800" height="46" transform="rotate(-20 300 200)"/>' +
    '<rect x="-100" y="240" width="800" height="46" transform="rotate(-20 300 200)"/>' +
    '</g>' +
    '<text x="300" y="215" text-anchor="middle" font-family="Arial Black, Arial, sans-serif" ' +
    'font-size="46" fill="#ffffff">' + titel + '</text>' +
    '</svg>';
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
}

const galerij = vind("#galerij");
const galerijMelding = vind("#galerijMelding");
const lightbox = vind("#lightbox");
const grootBeeld = vind("#grootBeeld");
const sluitKnop = vind("#sluitKnop");

function sluitLightbox() {
  lightbox.hidden = true;
  grootBeeld.removeAttribute("src");
}

if (galerij) {
  fotos.forEach(function (foto) {
    const bron = maakAfbeelding(foto.titel, foto.kleur);
    const figuur = document.createElement("figure");
    figuur.className = "foto";

    const knop = document.createElement("button");
    knop.type = "button";
    knop.setAttribute("aria-label", "Vergroot afbeelding: " + foto.titel);

    const plaatje = document.createElement("img");
    plaatje.src = bron;
    plaatje.alt = foto.titel;

    plaatje.addEventListener("error", function () {
      plaatje.dataset.mislukt = "ja";
      const vervanger = document.createElement("div");
      vervanger.className = "placeholder";
      vervanger.textContent = "Deze afbeelding is momenteel niet beschikbaar.";
      knop.replaceChildren(vervanger);
    });

    knop.addEventListener("click", function () {
      if (plaatje.dataset.mislukt === "ja") {
        return;
      }
      grootBeeld.src = bron;
      grootBeeld.alt = foto.titel;
      lightbox.hidden = false;
      sluitKnop.focus();
    });

    knop.append(plaatje);

    const onderschrift = document.createElement("figcaption");
    const naam = document.createElement("span");
    naam.textContent = foto.titel;

    const download = document.createElement("a");
    download.className = "download";
    download.href = bron;
    download.download = foto.titel.replace(/[^a-zA-Z0-9]+/g, "-") + ".svg";
    download.textContent = "Download";
    download.addEventListener("click", function (gebeurtenis) {
      if (plaatje.dataset.mislukt === "ja") {
        gebeurtenis.preventDefault();
        galerijMelding.textContent = "Deze afbeelding is momenteel niet beschikbaar om te downloaden.";
        galerijMelding.className = "melding fout";
      }
    });

    onderschrift.append(naam, download);
    figuur.append(knop, onderschrift);
    galerij.append(figuur);
  });

  sluitKnop.addEventListener("click", sluitLightbox);
  lightbox.addEventListener("click", function (gebeurtenis) {
    if (gebeurtenis.target === lightbox) {
      sluitLightbox();
    }
  });
  document.addEventListener("keydown", function (gebeurtenis) {
    if (gebeurtenis.key === "Escape" && !lightbox.hidden) {
      sluitLightbox();
    }
  });
}

/* Galerij: video afspelen */
const speler = vind("#speler");
const afspeelKnop = vind("#afspeelKnop");
const videoMelding = vind("#videoMelding");

function toonVideoFout() {
  videoMelding.textContent = "Deze video is momenteel niet beschikbaar.";
  videoMelding.className = "melding fout";
}

if (speler && afspeelKnop) {
  afspeelKnop.addEventListener("click", function () {
    videoMelding.textContent = "";
    const belofte = speler.play();
    if (belofte !== undefined) {
      belofte.catch(toonVideoFout);
    }
  });
  speler.addEventListener("error", toonVideoFout);
  const bronElement = speler.querySelector("source");
  if (bronElement) {
    bronElement.addEventListener("error", toonVideoFout);
  }
}

/* FAQ: vragen openen en sluiten */
const faqData = [
  { vraag: "Wie is Joost Klein?", antwoord: "Joost Klein is een Friese artiest, geboren in 1997 in Leeuwarden. Hij maakt hiphop met invloeden uit elektronische muziek." },
  { vraag: "Welke muziek maakt hij?", antwoord: "Zijn muziek is hiphop met invloeden uit drum-and-bass, hardstyle en gabber." },
  { vraag: "Wat is Europapa?", antwoord: "Europapa is het nummer waarmee hij in 2024 Nederland vertegenwoordigde op het Eurovisie Songfestival." },
  { vraag: "Waar kan ik zijn muziek beluisteren?", antwoord: "Je vindt zijn muziek op streamingdiensten zoals Spotify en op YouTube. Op de homepage staan links naar zijn nummers." },
  { vraag: "Is dit de officiële website?", antwoord: "Nee, dit is een fansite die is gemaakt voor een schoolproject." },
  { vraag: "Hoe stel ik zelf een vraag?", antwoord: "Gebruik het formulier onder de veelgestelde vragen op deze pagina." }
];

const faqLijst = vind("#faqLijst");

if (faqLijst) {
  try {
    faqData.forEach(function (item) {
      const blok = document.createElement("div");
      blok.className = "faq-item";

      const knop = document.createElement("button");
      knop.type = "button";
      knop.className = "faq-vraag";
      knop.setAttribute("aria-expanded", "false");
      knop.textContent = item.vraag;

      const antwoord = document.createElement("p");
      antwoord.className = "faq-antwoord";
      antwoord.hidden = true;
      antwoord.textContent = item.antwoord;

      knop.addEventListener("click", function () {
        const openen = antwoord.hidden;
        antwoord.hidden = !openen;
        knop.setAttribute("aria-expanded", openen ? "true" : "false");
      });

      blok.append(knop, antwoord);
      faqLijst.append(blok);
    });
  } catch (fout) {
    faqLijst.textContent = "Het antwoord kan momenteel niet worden weergegeven. Probeer het later opnieuw.";
  }
}

/* FAQ: vraagformulier */
const formulier = vind("#vraagFormulier");
const formMelding = vind("#formMelding");

if (formulier) {
  formulier.addEventListener("submit", function (gebeurtenis) {
    gebeurtenis.preventDefault();
    try {
      if (!formulier.checkValidity()) {
        formMelding.textContent = "Vul alle velden in en gebruik een geldig e-mailadres.";
        formMelding.className = "melding fout";
        formulier.reportValidity();
        return;
      }
      /* Hier zou de vraag naar een server gestuurd worden. Voor school tonen we een bevestiging. */
      formMelding.textContent = "Bedankt! Je vraag is ontvangen.";
      formMelding.className = "melding ok";
      formulier.reset();
    } catch (fout) {
      formMelding.textContent = "Het verzenden van uw vraag is niet gelukt. Probeer het later opnieuw.";
      formMelding.className = "melding fout";
    }
  });
}
