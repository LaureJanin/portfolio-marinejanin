# Guide : mettre à jour mon portfolio

Le site est sur https://marinejanin.netlify.app/. Tout se modifie depuis github.com, sans rien installer. Chaque modification est publiée automatiquement en 1 à 2 minutes.

## 1. Se connecter

1. Accepter l'invitation reçue par e-mail (dépôt `portfolio-marinejanin`).
2. Ouvrir https://github.com/LaureJanin/portfolio-marinejanin.

## 2. Modifier un fichier

1. Ouvrir le fichier dans GitHub (voir les chemins ci-dessous).
2. Cliquer sur le **crayon** (Edit this file), en haut à droite.
3. Modifier le texte.
4. Cliquer sur **Commit changes…**, puis **Commit changes** à nouveau.
5. Attendre 1 à 2 minutes et recharger le site.

## 3. Où modifier quoi

| Je veux changer… | Fichier |
| --- | --- |
| Mon accroche, mon e-mail, mon parcours, mes compétences (français) | `src/data/profil.json` |
| La même chose en anglais | `src/data/profil.en.json` |
| Un projet (français) | `src/content/projects/nom-du-projet.md` |
| Un projet (anglais) | `src/content/projects/en/nom-du-projet.md` |
| Ma photo | `public/marine.jpg` |

### Les fichiers `profil.json`

Les textes sont entre guillemets `"..."`. Modifier uniquement le texte à l'intérieur des guillemets. Ne pas supprimer les virgules, les guillemets, ni les accolades `{ }` et crochets `[ ]`.

Pour ajouter une expérience : copier un bloc `{ ... }` de la liste `parcours`, le coller après une virgule, et changer les textes.

Si le site ne se met plus à jour après une modification, c'est probablement une virgule ou un guillemet oublié : revenir sur le fichier et comparer avec les lignes voisines.

## 4. Ajouter un projet

1. Ouvrir `src/content/projects/_modele.md` et copier son contenu.
2. Dans le dossier `src/content/projects`, cliquer sur **Add file → Create new file**.
3. Donner un nom sans accent ni espace, avec `.md` à la fin (exemple : `analyse-ventes.md`).
4. Coller le contenu et remplacer les textes. En haut, entre les deux lignes `---` :
   - `titre` : le titre du projet
   - `resume` : une phrase de résumé
   - `annee` : l'année
   - `outils` : la liste des outils, entre crochets
   - `ordre` : 1 pour le premier de la liste, 2 pour le deuxième, etc.
5. Sous le deuxième `---`, écrire les parties **Contexte**, **Méthode** et **Résultat**.
6. Cliquer sur **Commit changes**.

Pour la version anglaise : refaire la même chose dans le dossier `src/content/projects/en`, avec **le même nom de fichier**.

Pour supprimer un projet : ouvrir le fichier, cliquer sur les trois points `…` en haut à droite, puis **Delete file**.

## 5. Ajouter une image à un projet

1. Dans le dossier `public`, créer un dossier `projets` (si besoin) et y déposer l'image : **Add file → Upload files**.
2. Dans le fichier du projet, ajouter en haut (entre les `---`) :

```
image: "/projets/nom-de-l-image.png"
imageAlt: "Description de l'image"
```

## 6. Vérifier la publication

Sur https://app.netlify.com, le site `marinejanin` indique **Published** quand la mise à jour est en ligne. En cas d'échec (**Failed**), le détail de l'erreur indique le fichier concerné.

## À ne pas toucher

Les dossiers `src/components`, `src/layouts`, `src/pages`, `src/views` et les fichiers à la racine : ils contiennent le fonctionnement du site.
