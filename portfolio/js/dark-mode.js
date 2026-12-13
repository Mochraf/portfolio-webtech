const html = document.documentElement;
const knop = document.getElementById("modus-knop");

function zetModus(donker) {
  html.classList.toggle("dark", donker);
  if (knop) {
    knop.textContent = donker ? "Lichte modus" : "Donkere modus";
  }
}

// begin met de bewaarde keuze, of met de keuze van het toestel
let bewaard = null;
try {
  bewaard = localStorage.getItem("modus");
} catch (fout) {
  bewaard = null;
}
const toestelIsDonker = window.matchMedia("(prefers-color-scheme: dark)").matches;
zetModus(bewaard ? bewaard === "donker" : toestelIsDonker);

if (knop) {
  knop.addEventListener("click", () => {
    const donker = !html.classList.contains("dark");
    zetModus(donker);
    try {
      localStorage.setItem("modus", donker ? "donker" : "licht");
    } catch (fout) {
      console.error("Keuze niet bewaard: " + fout);
    }
  });
}
