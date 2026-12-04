// ===== ÉNONCÉ (ne pas modifier) =====
const enonce = `
F2 — Le convertisseur de saisie (Niveau 1 — Facile)

Objectif : comprendre qu'une saisie est du texte et la convertir avec Number().
Contexte : un formulaire de recharge mobile money renvoie toujours le montant sous forme de texte.

Consignes :
1. Déclare const saisie = '2500'; et affiche saisie + 500.
2. Explique en commentaire pourquoi le résultat est faux.
3. Corrige avec Number() et affiche le bon total.
4. Avant de les tester, écris tes prédictions pour Number(''), Number('abc'), Number(' 42 ') et Number(true), puis vérifie.

Résultat attendu :
2500500, puis 3000 ; les prédictions vérifiées : 0, NaN, 42, 1.

Recherche (à rédiger dans RECHERCHES.md) :
Qu'est-ce que NaN, et pourquoi NaN === NaN renvoie false ? Quelle fonction utiliser pour le détecter ?
`;
// ===== FIN ÉNONCÉ =====

// ✍️ Ton code ici 👇 (règles : const/let, ===, gabarits littéraux, fonctions fléchées, camelCase)
// 1. Déclare const saisie = '2500' et affiche saisie + 500
const saisie = '2500';
console.log(saisie + 500); // Affiche '2500500'

// 2. Explication : '+' avec une chaîne de caractères fait une concaténation (texte collé au texte)
// au lieu d'une addition mathématique.

// 3. Correction avec Number() et affichage du bon total
const montant = Number(saisie);
const calculerTotal = (valeur, bonus) => valeur + bonus;
console.log(calculerTotal(montant, 500)); // Affiche 3000

// 4. Prédictions avant vérification :
// Number('')     -> prédiction : 0
// Number('abc')  -> prédiction : NaN
// Number(' 42 ') -> prédiction : 42
// Number(true)   -> prédiction : 1

const predictions = {
  chaineVide: 0,
  texteNonNumerique: NaN,
  espacesAutour: 42,
  booleenVrai: 1
};

const verifierConversions = () => {
  const resultats = {
    chaineVide: Number(''),
    texteNonNumerique: Number('abc'),
    espacesAutour: Number(' 42 '),
    booleenVrai: Number(true)
  };

  console.log(`Prédictions : 0, NaN, 42, 1`);
  console.log(
    `Vérifications : ${resultats.chaineVide}, ${resultats.texteNonNumerique}, ${resultats.espacesAutour}, ${Number.isNaN(resultats.booleenVrai) ? 'NaN' : resultats.booleenVrai}`
  );
  console.log(`Test égalité stricte sur NaN : ${NaN === NaN}`);
};

verifierConversions();

const saisie = '2500';
console.log(saisie + 500); 

console.log(Number(saisie) + 500); 

console.log(Number(''));     
console.log(Number('abc'));  
console.log(Number(' 42 ')); 
console.log(Number(true));