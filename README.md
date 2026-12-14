# EAG-MACONDIANDO-2027

Site de visite virtuelle de l’exposition.

## Déploiement

1. Révoquer l’ancienne clé Flickr et en créer une nouvelle.
2. Dans GitHub, ajouter cette clé comme secret du dépôt : **Settings → Secrets and variables → Actions**, nom `FLICKR_API_KEY`.
3. Dans **Settings → Pages**, choisir **GitHub Actions** comme source de déploiement.
4. Envoyer un commit sur `main` ou lancer **Deploy to GitHub Pages** depuis l’onglet **Actions**.

Le workflow génère `photos.json` à chaque déploiement. La clé reste dans les Secrets GitHub : ne pas l’ajouter au code.
