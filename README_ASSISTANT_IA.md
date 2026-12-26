# Ajouter Gemini à NANTENAINA_PORTFOLIO

L'interface React est dans `src/components/ChatAssistant.jsx` et son style dans `src/components/ChatAssistant.css`. Le backend Cloudflare Worker est dans `worker/`.

## 1. Créer une clé Gemini

1. Ouvre https://aistudio.google.com/apikey.
2. Crée une clé API Gemini.
3. Garde-la privée : ne la colle jamais dans React, Vercel `VITE_*`, GitHub ou un fichier `.env` du frontend.

Le Worker utilise `gemini-3.8-flash` via l'API `generateContent`.

## 2. Déployer le Worker Cloudflare

Installe Node.js/npm si nécessaire, puis dans un terminal :

```bash
cd worker
npx wrangler login
```

Ouvre `worker/wrangler.toml` et remplace `ALLOWED_ORIGINS` par les URL exactes du portfolio, séparées par des virgules. Exemple :

```toml
[vars]
ALLOWED_ORIGINS = "http://localhost:5173,https://MON-PROJET.vercel.app,https://MON-DOMAINE.com"
```

Déploie le Worker :

```bash
npx wrangler deploy
```

Ajoute la clé Gemini comme secret Cloudflare :

```bash
npx wrangler secret put GEMINI_API_KEY
```

Colle la clé quand Wrangler la demande. Ne mets pas de guillemets. Tu peux aussi gérer ce secret dans Cloudflare Dashboard > Workers & Pages > ton Worker > Settings > Variables and Secrets.

La commande `wrangler deploy` affiche l'adresse publique du Worker, par exemple :

```text
https://nantenaina-portfolio-ai.TON-SOUS-DOMAINE.workers.dev
```

Conserve cette URL.

## 3. Tester en local

À la racine du projet (pas dans `worker/`), crée `.env.local` :

```env
VITE_CHAT_API_URL=https://nantenaina-portfolio-ai.TON-SOUS-DOMAINE.workers.dev
```

Remplace la valeur par l'URL réellement affichée par Wrangler.

Puis :

```bash
npm install
npm run dev
```

Ouvre l'adresse locale donnée par Vite (habituellement http://localhost:5173) et teste le bouton de discussion.

## 4. Configurer Vercel

Dans Vercel :

1. Ouvre le projet du portfolio.
2. Va dans Settings > Environment Variables.
3. Ajoute `VITE_CHAT_API_URL` avec l'URL publique du Worker.
4. Coche Production (et Preview si tu souhaites aussi tester les déploiements Preview).
5. Enregistre puis lance un nouveau déploiement (Redeploy).

Ne crée PAS de variable `VITE_GEMINI_API_KEY`. La seule clé Gemini doit rester dans les secrets Cloudflare.

## 5. Vérifications et sécurité

- `ALLOWED_ORIGINS` doit contenir le domaine exact qui sert le portfolio. Si le domaine Vercel change, mets à jour cette liste et redéploie le Worker.
- CORS limite les appels depuis les navigateurs d'autres sites, mais ce n'est pas une authentification : un script peut appeler l'URL du Worker directement. Avant une forte exposition publique, configure une règle de limitation de débit (rate limiting) dans Cloudflare et surveille les quotas Gemini dans Google AI Studio.
- Les quotas gratuits Gemini peuvent varier selon le modèle, le pays, la capacité et le niveau du compte. Ils ne garantissent pas une utilisation illimitée. Si tu actives la facturation Google, surveille les coûts.
- Le Worker limite la taille des messages et ne renvoie pas la clé API au navigateur.
- Les réponses générées peuvent être incorrectes. Les informations personnelles du profil sont encadrées dans les instructions du Worker ; modifie `PROFILE_CONTEXT` dans `worker/src/index.js` quand les informations du CV changent.

## Fichiers ajoutés/modifiés

- `src/components/ChatAssistant.jsx` : interface flottante du chat.
- `src/components/ChatAssistant.css` : style responsive, compatible avec les variables de thème existantes.
- `src/App.jsx` : montage du composant sans remplacer les sections existantes.
- `worker/src/index.js` : API Cloudflare Worker et appel Gemini.
- `worker/wrangler.toml` : configuration de déploiement et liste des origines autorisées.
- `.env.example` : exemple de configuration frontend.
- `.gitignore` : ignore les fichiers `.env` locaux.
