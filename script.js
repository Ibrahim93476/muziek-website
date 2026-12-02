const themeKnop = document.getElementById("themeKnop");
const randomKnop = document.getElementById("randomKnop");
const randomUitkomst = document.getElementById("randomUitkomst");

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
    // opslaan lukt niet, de knop werkt nog steeds
  }
});

randomKnop.addEventListener("click", function () {
  const links = document.querySelectorAll(".nummer a");
  const gekozen = links[Math.floor(Math.random() * links.length)];
  randomUitkomst.innerHTML = "";
  const tekst = document.createTextNode("Luister naar: ");
  const nieuweLink = document.createElement("a");
  nieuweLink.href = gekozen.href;
  nieuweLink.target = "_blank";
  nieuweLink.rel = "noopener";
  nieuweLink.textContent = gekozen.textContent;
  randomUitkomst.append(tekst, nieuweLink);
});
