/* Galeries du portfolio : pour ajouter une capture, ajoute une ligne [fichier, légende]. */
const BASE_SIRH = "capture SIRH/";

const GALLERIES = {
  sirh: {
    "DG": {
      dir: BASE_SIRH + "Capture DG/",
      items: [
        ["Tableau de bord 1.png", "Tableau de bord DG : indicateurs stratégiques"],
        ["Tableau de bord 2.png", "Turnover, ancienneté, absentéisme par service"],
        ["Tableau de bord 3.png", "Workflow de validation des demandes"],
        ["Liste Employés.png", "Gestion des employés : filtres, rôles, situations"],
        ["Import Employe.png", "Import des employés depuis Excel"],
        ["Services.png", "Services et départements"],
        ["Postes.png", "Postes et fonctions par niveau"],
        ["affectations.png", "Affectations employés ↔ superviseurs"],
        ["Tous les Demandes Absences.png", "Toutes les demandes d'absence"],
        ["Type d'absences.png", "Types d'absence configurables"],
        ["reglage de pointage.png", "Règles de pointage : retards, absence automatique"],
        ["Stats asssidité.png", "Classement d'assiduité"]
      ]
    },
    "DAF": {
      dir: BASE_SIRH + "Capture DAF/",
      items: [
        ["Tableau de bord Daf 1.png", "Tableau de bord DAF : masse salariale, congés, contrats"],
        ["Tableau de bord Daf 2.png", "Coût RH par service et évolution du coût moyen"],
        ["Tableau de bord Daf 3.png", "Effectifs par service et évolution des embauches"],
        ["Fiche de Paie.png", "Fiches de paie du mois, statut brouillon / validée"],
        ["Fiche de Paie2.png", "Détail d'une fiche : brut, retenues, net à payer"],
        ["Config Paie.png", "Configuration de la paie : IPRES, CSS, TRIMF, génération auto"],
        ["Config RH.png", "Configuration RH : budget, seuils d'alerte"]
      ]
    },
    "DT": {
      dir: BASE_SIRH + "Capture DT/",
      items: [
        ["Tableau de bord DT 1.png", "Tableau de bord DT : présences du jour"],
        ["Tableau de bord DT 2.png", "Alertes sous-effectif"],
        ["Tableau de bord DT 3.png", "Postes et compétences"],
        ["horaire des services.png", "Horaires de travail par service"],
        ["horaire des services config.png", "Création d'un horaire"],
        ["Reglage de pointage.png", "Règles de pointage"],
        ["Stats assuidité par service.png", "Assiduité par service"],
        ["diffusion de messages.png", "Message de diffusion par rôle ou département"]
      ]
    },
    /* À compléter avec la sortie de : ls '.\capture SIRH\Capture MANAGER\' et Capture EMPLOYEE */
    "Manager": { dir: BASE_SIRH + "Capture MANAGER/", items: [
      ["Tableau de bord MANAGER 1.png", "Tableau de bord Manager"],
      ["Pointage.png", "Pointage de l'équipe"],
      ["Traitement demnde.png", "Traitement d'une demande d'absence"],
      ["Proposition de prime.png", "Proposition de prime d'assiduité"],
      ["Reglage de Pointage pour son service.png", "Règles de pointage de son service"],
      ["notification.png", "Notifications"]
    ] },
    "Employé": { dir: BASE_SIRH + "Capture EMPLOYEE/", items: [
      ["Tableau de bord EMPLOYEE.png", "Tableau de bord Employé"],
      ["mon pointage.png", "Mon pointage"],
      ["une demande d'abscence.png", "Nouvelle demande d'absence"],
      ["Etat du workflow de la demande.png", "Suivi du workflow d'une demande"],
      ["Mes absences.png", "Mes absences"],
      ["mes fiche de paie.png", "Mes fiches de paie"],
      ["Mon horaire de travail.png", "Mon horaire de travail"],
      ["messagerie interne.png", "Messagerie interne"]
    ] }
  },

  /* À compléter avec le contenu du dossier « Mobile Devices » (captures de l'app de films) */
  film: { dir: "Mobile Devices/", items: [
    ["1000873102.png", "Accueil (thème clair) : à l'affiche, populaires"],
    ["1000873104.png", "Accueil (thème sombre)"],
    ["1000873103.png", "Recherche de films"],
    ["1000873108.png", "Fiche détail : note, genres, actions"],
    ["1000873109.png", "Synopsis, distribution, films similaires"],
    ["1000873111.png", "Bande-annonce YouTube intégrée"],
    ["1000873110.png", "Commentaires et notes"],
    ["1000873106.png", "Favoris synchronisés"],
    ["1000873105.png", "À regarder plus tard"],
    ["1000873107.png", "Menu d'actions"]
  ] }
};

const src = (dir, file) => encodeURI(dir + file);

function figure(dir, [file, caption], group) {
  const f = document.createElement("figure");
  const a = document.createElement("a");
  a.href = src(dir, file);
  a.dataset.group = group;
  a.dataset.caption = caption;
  const img = document.createElement("img");
  img.src = src(dir, file);
  img.alt = caption;
  a.appendChild(img);
  const c = document.createElement("figcaption");
  c.textContent = caption;
  f.append(a, c);
  return f;
}

/* ---------- SIRH : onglets par rôle ---------- */
(function initSirh() {
  const tabs = document.getElementById("sirh-tabs");
  const grid = document.getElementById("sirh-grid");
  if (!tabs || !grid) return;
  const roles = Object.keys(GALLERIES.sirh).filter(r => GALLERIES.sirh[r].items.length);
  const show = role => {
    const g = GALLERIES.sirh[role];
    grid.replaceChildren(...g.items.map(it => figure(g.dir, it, "sirh-" + role)));
    tabs.querySelectorAll("button").forEach(b => b.setAttribute("aria-selected", b.dataset.role === role));
  };
  roles.forEach((r, i) => {
    const b = document.createElement("button");
    b.type = "button";
    b.role = "tab";
    b.dataset.role = r;
    b.textContent = r + " · " + GALLERIES.sirh[r].items.length;
    b.addEventListener("click", () => show(r));
    tabs.appendChild(b);
  });
  if (roles.length) show(roles[0]);
})();

/* ---------- Film App ---------- */
(function initFilm() {
  const grid = document.getElementById("film-grid");
  if (!grid) return;
  const g = GALLERIES.film;
  if (!g.items.length) { grid.hidden = true; return; }
  grid.replaceChildren(...g.items.map(it => figure(g.dir, it, "film")));
})();

/* ---------- Lightbox ---------- */
(function lightbox() {
  const box = document.getElementById("lightbox");
  const img = box.querySelector("img");
  const cap = box.querySelector("figcaption");
  let list = [], idx = 0;

  const render = () => {
    const a = list[idx];
    img.src = a.href;
    img.alt = a.dataset.caption;
    cap.textContent = a.dataset.caption + "  (" + (idx + 1) + "/" + list.length + ")";
  };
  const open = a => {
    list = [...document.querySelectorAll('a[data-group="' + a.dataset.group + '"]')];
    idx = list.indexOf(a);
    render();
    box.showModal();
  };
  const step = d => { idx = (idx + d + list.length) % list.length; render(); };

  document.addEventListener("click", e => {
    const a = e.target.closest("a[data-group]");
    if (a) { e.preventDefault(); open(a); }
  });
  box.querySelector(".lb-prev").addEventListener("click", () => step(-1));
  box.querySelector(".lb-next").addEventListener("click", () => step(1));
  box.querySelector(".lb-close").addEventListener("click", () => box.close());
  box.addEventListener("click", e => { if (e.target === box) box.close(); });
  box.addEventListener("keydown", e => {
    if (e.key === "ArrowLeft") step(-1);
    if (e.key === "ArrowRight") step(1);
  });
})();