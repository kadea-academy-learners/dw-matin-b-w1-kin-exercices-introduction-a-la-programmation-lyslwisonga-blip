# RECHERCHES — Semaine 13

> Pour chaque exercice : reformule avec tes mots (pas de copier-coller), ajoute un test que tu as exécuté toi-même,
> et cite une source précise (une page, pas juste « Google »). MDN en français est la référence.
> Si tu as utilisé une IA, indique ton prompt et vérifie sa réponse sur MDN.
> Ne modifie pas les titres `## F1 — …` : ils servent à l'évaluation automatique.

## F1 — Ma carte d'apprenant

**Question :** Pourquoi typeof null renvoie-t-il 'object' alors que null n'est pas un objet ?

**Ma réponse (avec mes mots, 3 à 5 lignes) :**

C'est un héritage historique lié à la création de JavaScript en 1995. Les types de données étaient alors identifiés par des codes binaires, et le vide (null) partageait malencontreusement le même indicateur que les objets. Modifier cela aujourd'hui casserait des milliers de sites internet existants, ce qui oblige les développeurs à conserver cette anomalie par souci de compatibilité.

**Mon test dans la console :**

```js
// colle ici le test que tu as exécuté et le résultat obtenu
```

**Source :** 

**IA utilisée ? (prompt + vérification sur MDN) :** non

## F2 — Le convertisseur de saisie

**Question :** Qu'est-ce que NaN, et pourquoi NaN === NaN renvoie false ? Quelle fonction utiliser pour le détecter ?

**Ma réponse (avec mes mots, 3 à 5 lignes) :**

NaN (Not-a-Number) est une valeur spéciale en JavaScript qui indique le résultat d'une opération mathématique invalide ou d'une conversion ratée. NaN === NaN renvoie false par convention technique (norme internationale), car une valeur d'erreur indéterminée ne peut pas être égale à une autre. Pour le détecter de manière fiable, il faut utiliser la fonction Number.isNaN().

**Mon test dans la console :**

```js
Number('abc'); // NaN
NaN === NaN; // false
Number.isNaN(Number('abc')); // true
```

**Source :MDN Web Docs — NaN et Number.isNaN()

**IA utilisée ? (prompt + vérification sur MDN) :** oui

## F3 — Pair ou impair : le tirage des tickets

**Question :** Que renvoie -7 % 2 ? Déduis-en pourquoi il vaut mieux tester % 2 !== 0 plutôt que % 2 === 1 pour détecter un nombre impair.

**Ma réponse (avec mes mots, 3 à 5 lignes) :**

-7 % 2 renvoie -1 en JavaScript, car l'opérateur modulo conserve le signe du nombre de départ. Si l'on teste un nombre impair avec % 2 === 1, la condition échouera pour les nombres négatifs puisque leur reste est -1. Il est donc préférable d'utiliser % 2 !== 0, qui permet de capturer universellement tous les nombres impairs, qu'ils soient positifs ou négatifs.

**Mon test dans la console :**

```js
// colle ici le test que tu as exécuté et le résultat obtenu
```

**Source :** 

**IA utilisée ? (prompt + vérification sur MDN) :** non

## F4 — Le contrôleur du bus

**Question :** Peut-on enchaîner plusieurs ternaires ? Pourquoi est-ce souvent déconseillé ?

**Ma réponse (avec mes mots, 3 à 5 lignes) :**

Oui, il est techniquement possible d'enchaîner plusieurs opérateurs ternaires en imbriquant les conditions. Cependant, cette pratique est fortement déconseillée car elle nuit gravement à la lisibilité du code et complique sa maintenance ou son débogage. Pour des structures décisionnelles complexes, il est toujours préférable de privilégier des blocs if / else if / else plus clairs et structurés.

**Mon test dans la console :**

```js
// colle ici le test que tu as exécuté et le résultat obtenu
```

**Source :** 

**IA utilisée ? (prompt + vérification sur MDN) :** non

## F5 — Ma première fonction fléchée

**Question :** Quand peut-on enlever les parenthèses autour des paramètres, et quand peut-on enlever return et les accolades ?

**Ma réponse (avec mes mots, 3 à 5 lignes) :**

On peut enlever les parenthèses quand la fonction n'attend qu'un seul mot ou nombre à travailler. On peut aussi supprimer les accolades et le mot return quand la réponse tient sur une seule ligne. Dans ce cas, la fonction donne automatiquement le résultat sans qu'on ait besoin de lui demander !

**Mon test dans la console :**

```js
// colle ici le test que tu as exécuté et le résultat obtenu
```

**Source :** 

**IA utilisée ? (prompt + vérification sur MDN) :** non

## F6 — Le compte à rebours

**Question :** À quoi sert le mot-clé continue ? Quelle différence avec break ?

**Ma réponse (avec mes mots, 3 à 5 lignes) :**

e mot-clé continue sert à zapper le tour actuel de la boucle pour passer direct au suivant. La différence avec break, c'est que break stoppe tout et ferme la boucle d'un coup sec. En gros, continue saute juste une étape et reprend le fil, alors que break coupe tout et annule la suite !

**Mon test dans la console :**

```js
// colle ici le test que tu as exécuté et le résultat obtenu
```

**Source :** 

**IA utilisée ? (prompt + vérification sur MDN) :** non

## M1 — FizzBuzz kinois

**Question :** Pourquoi FizzBuzz est-il célèbre dans les entretiens d'embauche de développeurs ?

**Ma réponse (avec mes mots, 3 à 5 lignes) :**

FizzBuzz est célèbre parce qu'il permet de vérifier rapidement si un candidat sait vraiment coder. C'est un test très simple qui élimine tout de suite les personnes qui connaissent la théorie mais n'ont pas la logique de base. Il permet aux recruteurs de voir en quelques minutes si le développeur maîtrise les boucles, les conditions et sait organiser sa réflexion.

**Mon test dans la console :**

```js
// colle ici le test que tu as exécuté et le résultat obtenu
```

**Source :** 

**IA utilisée ? (prompt + vérification sur MDN) :** non

## M2 — Le distributeur automatique (DAB)

**Question :** Comment afficher 75000 sous la forme 75 000 avec toLocaleString() ?

**Ma réponse (avec mes mots, 3 à 5 lignes) :**

Pour afficher 75000 sous la forme 75 000, il suffit d'utiliser la méthode .toLocaleString('fr-FR') directement sur ton nombre. JavaScript va automatiquement formater le chiffre en y insérant des espaces pour séparer les milliers selon la norme française. Tu peux facilement l'intégrer dans un message en écrivant par exemple ${nombre.toLocaleString('fr-FR')}.

**Mon test dans la console :**

```js
// colle ici le test que tu as exécuté et le résultat obtenu
```

**Source :** 

**IA utilisée ? (prompt + vérification sur MDN) :** non

## M3 — Le détecteur de champs vides (Truthy / Falsy)

**Question :** Quelle est la liste complète des valeurs falsy en JavaScript ? (Indice : il y en a plus que dans cet exercice.)

**Ma réponse (avec mes mots, 3 à 5 lignes) :**

En JavaScript, une valeur falsy est une valeur qui est évaluée comme étant fausse lorsqu'on la teste dans une condition. Il existe exactement 8 valeurs considérées comme falsy : le booléen false, le chiffre 0, le zéro négatif -0, le BigInt 0n, la chaîne de caractères vide (""), null, undefined, et NaN. Tout le reste, y compris le chiffre 1, le texte '0' ou des tableaux vides, est considéré comme truthy.

**Mon test dans la console :**

```js
// colle ici le test que tu as exécuté et le résultat obtenu
```

**Source :** 

**IA utilisée ? (prompt + vérification sur MDN) :** non

## M4 — Le score par défaut : || contre ??

**Question :** Que fait l'opérateur ?? (coalescence des nuls) et en quoi est-il différent de || ?

**Ma réponse (avec mes mots, 3 à 5 lignes) :**

L'opérateur ?? (coalescence des nuls) renvoie la valeur de droite uniquement si celle de gauche est null ou undefined. Il se différencie de l'opérateur || car ce dernier réagit à toutes les valeurs falsy, comme le chiffre 0 ou false. Ainsi, ?? est beaucoup plus précis pour définir une valeur par défaut sans risquer d'effacer par erreur un résultat valide tel qu'un score de zéro.

**Mon test dans la console :**

```js
// colle ici le test que tu as exécuté et le résultat obtenu
```

**Source :** 

**IA utilisée ? (prompt + vérification sur MDN) :** non

## M5 — La vitre teintée (portée de bloc)

**Question :** Pourquoi var est-il banni du code moderne ? Cherche ce que sont la portée de fonction et le « hoisting ».

**Ma réponse (avec mes mots, 3 à 5 lignes) :**

var est banni du code moderne car il utilise une portée de fonction au lieu d'une portée de bloc, ce qui lui permet de fuir hors des conditions ou des boucles et de créer des bugs inattendus. Son mécanisme de hoisting (qui remonte les déclarations en haut du code en les initialisant à undefined) rendait aussi le code imprévisible. C'est pourquoi on utilise désormais let et const, qui offrent un contrôle beaucoup plus rigoureux et sécurisé.

**Mon test dans la console :**

```js
// colle ici le test que tu as exécuté et le résultat obtenu
```

**Source :** 

**IA utilisée ? (prompt + vérification sur MDN) :** non

## M6 — Le détective du return

**Question :** Le troisième bug vient de l'« insertion automatique de point-virgule » (ASI). Explique ce mécanisme en 3 lignes.

**Ma réponse (avec mes mots, 3 à 5 lignes) :**

L'insertion automatique de point-virgule (ASI) est un mécanisme où JavaScript ajoute de lui-même des points-virgules aux endroits qu'il juge nécessaires en fin de ligne. Si vous retournez à la ligne juste après un mot-clé comme return, JavaScript insère un point-virgule fantôme de manière prématurée. Cela coupe l'instruction et renvoie undefined par erreur, empêchant le code situé sur la ligne suivante d'être lu.

**Mon test dans la console :**

```js
// colle ici le test que tu as exécuté et le résultat obtenu
```

**Source :** 

**IA utilisée ? (prompt + vérification sur MDN) :** non

## M7 — La tirelire numérique

**Question :** Cite tous les opérateurs d'affectation composée (+=, -=…) et donne un exemple pour chacun.

**Ma réponse (avec mes mots, 3 à 5 lignes) :**

Les principaux opérateurs d'affectation composée sont += (x += 3 pour ajouter), -= (x -= 1 pour soustraire), *= (x *= 2 pour multiplier), /= (x /= 2 pour diviser) et %= (x %= 3 pour le reste du modulo). Ils permettent de simplifier le code en modifiant directement la valeur d'une variable et en enregistrant le nouveau résultat en une seule opération.

**Mon test dans la console :**

```js
// colle ici le test que tu as exécuté et le résultat obtenu
```

**Source :** 

**IA utilisée ? (prompt + vérification sur MDN) :** non

## M8 — La batterie qui se décharge

**Question :** Quelle est la différence entre while et do...while ? Que donnerait l'étape 4 avec un do...while ?

**Ma réponse (avec mes mots, 3 à 5 lignes) :**

La principale différence est que while vérifie la condition avant d'exécuter le bloc de code (ce qui peut donner 0 tour si elle est fausse), tandis que do...while exécute toujours son bloc au moins une fois avant de la tester. Ainsi, pour l'étape 4 avec un départ à 15 %, un while classique ferait 0 tour, alors qu'un do...while ferait exactement 1 tour : la batterie baisserait à 0 % et le compteur passerait à 1 heure.

**Mon test dans la console :**

```js
// colle ici le test que tu as exécuté et le résultat obtenu
```

**Source :** 

**IA utilisée ? (prompt + vérification sur MDN) :** non

## A1 — Kadea Express v2 : le calculateur de livraison

**Question :** Pourquoi 0.1 + 0.2 ne donne-t-il pas 0.3 en JavaScript ? Et pourquoi toFixed() est un piège si on veut continuer à calculer ?

**Ma réponse (avec mes mots, 3 à 5 lignes) :**

...

**Mon test dans la console :**

```js
// colle ici le test que tu as exécuté et le résultat obtenu
```

**Source :** 

**IA utilisée ? (prompt + vérification sur MDN) :** non

## A2 — Le moteur de paie v2

**Question :** La méthode .reduce() n'a pas été vue en atelier. Explique ce qu'elle fait et réécris l'étape 2 avec elle.

**Ma réponse (avec mes mots, 3 à 5 lignes) :**

...

**Mon test dans la console :**

```js
// colle ici le test que tu as exécuté et le résultat obtenu
```

**Source :** 

**IA utilisée ? (prompt + vérification sur MDN) :** non

## A3 — L'inventaire en console

**Question :** Comment afficher seulement les colonnes nom et stock avec console.table() ? Et que renvoient .find() et .filter() quand rien ne correspond ?

**Ma réponse (avec mes mots, 3 à 5 lignes) :**

...

**Mon test dans la console :**

```js
// colle ici le test que tu as exécuté et le résultat obtenu
```

**Source :** 

**IA utilisée ? (prompt + vérification sur MDN) :** non

## A4 — Le classement de la promo

**Question :** Comment classer le bulletin de la meilleure à la moins bonne moyenne avec .sort() ? Pourquoi .sort() modifie-t-il le tableau d'origine, et comment l'éviter ?

**Ma réponse (avec mes mots, 3 à 5 lignes) :**

...

**Mon test dans la console :**

```js
// colle ici le test que tu as exécuté et le résultat obtenu
```

**Source :** 

**IA utilisée ? (prompt + vérification sur MDN) :** non

## A5 — Le nombre mystère

**Question :** Explique la « recherche dichotomique » et pourquoi 7 essais suffisent toujours pour trouver un nombre entre 1 et 100.

**Ma réponse (avec mes mots, 3 à 5 lignes) :**

...

**Mon test dans la console :**

```js
// colle ici le test que tu as exécuté et le résultat obtenu
```

**Source :** 

**IA utilisée ? (prompt + vérification sur MDN) :** non
