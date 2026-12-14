# EAG-MACONDIANDO-2027

Application copiée depuis EAG-Expo-Carre-2026.

URL de déploiement : à configurer dans GitHub Pages après la création du dépôt.

Les visuels d’affiche fournis sont ceux de l’exposition 2026 et devront être remplacés par ceux de l’édition 2027.

## Photos Flickr

Les photos sont exportées dans `photos.json` par GitHub Actions à chaque déploiement. La clé API n’est utilisée que pendant cette génération : elle n’est ni enregistrée dans le dépôt ni envoyée au navigateur.

1. Révoquer l’ancienne clé Flickr, qui était intégrée au JavaScript, et en créer une nouvelle.
2. Dans GitHub, ouvrir **Settings → Secrets and variables → Actions → New repository secret** et créer le secret `FLICKR_API_KEY` avec cette nouvelle clé.
3. Envoyer un commit sur `main` ou lancer manuellement **Deploy to GitHub Pages** dans l’onglet **Actions**.

Les photos sont actualisées à chaque déploiement. Le fichier `photos.json` est généré pendant le workflow et n’est pas commité.

Reste à faire :
- vérifier les dates et l'adresse
- compléter les oeuvres dans la pasta en normalisant les noms de fichiers
- réduire la taille en Mo des photos trop volumineuses
- copier le tout dans flickr
- Terminer le header ( logo, carte d'accès, informations complètes)
- faire le css des boutons
- Améliorer globalement la présentation
- Artistes
    - mettre le texte de l'artiste dans le json
    - quand on clique sur l'artiste, ouverture d'une fenêtre avec à gauche le texte sur l'artiste et à droite ses oeuvres
- Visite
    - Afficher le nom complet de l'artiste
    - cadrer les textes
    - dimensions des oeuvres ?
    - prix ( option vendu ?)
    - Quand on clique sur une oeuvre, zoom sur l'oeuvre avec flèches droite et gauche pour naviguer + bouton de retour
