# EAG-MACONDIANDO-2027

Application copiée depuis EAG-Expo-Carre-2026.

URL de déploiement : à configurer dans GitHub Pages après la création du dépôt.

Les visuels d’affiche fournis sont ceux de l’exposition 2026 et devront être remplacés par ceux de l’édition 2027.

## Proxy Flickr sécurisé

La clé API Flickr ne doit pas être placée dans le JavaScript du site ni dans le dépôt. Les photos sont chargées par un Cloudflare Worker qui conserve la clé comme secret et n’expose qu’une requête fixe vers les photos publiques de l’utilisateur `201112550@N08`. Comme la clé actuelle a été intégrée au JavaScript, la révoquer et en créer une nouvelle avant le déploiement.

1. Installer Node.js, puis depuis la racine du projet lancer `npx wrangler login`.
2. Créer le Worker : `npx wrangler deploy --config workers/flickr-proxy/wrangler.toml`. Noter l’URL `workers.dev` affichée.
3. Créer une nouvelle clé API Flickr, puis l’ajouter au secret Cloudflare (la commande la demande sans l’inscrire dans le dépôt) : `npx wrangler secret put FLICKR_API_KEY --config workers/flickr-proxy/wrangler.toml`.
4. Dans GitHub, ouvrir **Settings → Secrets and variables → Actions → Variables** et créer la variable `FLICKR_PROXY_URL` avec l’URL du Worker suivie de `/photos` (par exemple `https://<worker>.<compte>.workers.dev/photos`).
5. Le Worker autorise par défaut l’origine `https://didiervuillet.github.io`. Modifier `ALLOWED_ORIGIN` dans `workers/flickr-proxy/wrangler.toml` si le site utilise une autre origine, puis redéployer.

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

