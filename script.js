const items = [
  ["Accueil", "https://www.turquie.campusfrance.org/fr"],
  ["Actualités", "https://www.turquie.campusfrance.org/fr/recherche/type/actualite"],
  ["Dossiers thématiques", "https://www.turquie.campusfrance.org/fr/recherche/type/dossier"],
  ["FAQ", "https://www.turquie.campusfrance.org/fr/faq"],
  ["Bourses adaptées", "https://campusbourses.campusfrance.org/#/catalog?lang=fr&cid=169"],
  ["La France universitaire", "https://www.campusfrance.org/fr/carte-de-france"],
  ["Contact", "https://www.turquie.campusfrance.org/fr/contact"],
  ["Ressources documentaires", "https://www.campusfrance.org/fr/espace-documentaire"]
];

const menu = document.getElementById("menu");
for (const [title, url] of items) {
  const a = document.createElement("a");
  a.href = url;
  a.textContent = title;
  const li = document.createElement("li");
  li.append(a);
  menu.append(li);
}

document.getElementById("share").addEventListener("click", async () => {
  try {
    if (navigator.share) {
      await navigator.share({ title: document.title, url: location.href });
    } else {
      await navigator.clipboard.writeText(location.href);
      alert("Lien copié");
    }
  } catch (e) { /* partage annulé */ }
});
