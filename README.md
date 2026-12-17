# Générateur de musique Strudel

Ce projet génère une boucle musicale aléatoire en code [Strudel](https://strudel.cc/). Le programme choisit un tempo, une progression d'accords, des instruments et des volumes, puis assemble les percussions, la basse et le piano avec `stack()`.

## Générer et écouter un morceau

1. Installez Python 3 si nécessaire. Aucune bibliothèque supplémentaire n'est requise.
2. Dans un terminal ouvert dans le dossier du projet, exécutez :

   ```sh
   python generateur.py
   ```

3. Ouvrez `morceau-genere.js`, copiez son contenu dans [Strudel](https://strudel.cc/) et cliquez sur **play**.

Chaque exécution crée un nouveau morceau et **écrase** `morceau-genere.js`. Pour conserver un morceau, enregistrez une copie avant de relancer le générateur.
