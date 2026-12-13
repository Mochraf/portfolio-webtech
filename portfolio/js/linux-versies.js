const melding = document.getElementById("melding");
const lijst = document.getElementById("lijst");
const sjabloon = document.getElementById("sjabloon");

fetch("https://endoflife.date/api/v1/products/debian")
  .then(response => {
    if (response.ok) {
      return response.json();
    } else {
      return Promise.reject(response.status);
    }
  })
  .then(data => {
    const versies = data.result.releases.slice(0, 4);
    if (versies.length === 0) {
      melding.textContent = "Er zijn geen versies gevonden.";
      return;
    }
    melding.textContent = "";
    for (const versie of versies) {
      const kaartje = sjabloon.content.cloneNode(true);
      kaartje.querySelector('[data-veld="naam"]').textContent = "Debian " + versie.label;
      kaartje.querySelector('[data-veld="laatste"]').textContent = versie.latest.name;
      const status = kaartje.querySelector('[data-veld="status"]');
      if (versie.isEol) {
        status.textContent = "Niet meer ondersteund sinds " + versie.eolFrom + ".";
      } else {
        status.textContent = "Nog ondersteund tot " + versie.eolFrom + ".";
      }
      lijst.append(kaartje);
    }
  })
  .catch(fout => {
    melding.textContent = "De gegevens konden niet worden geladen. Probeer het later opnieuw.";
    console.error("Fout bij het ophalen: " + fout);
  });
