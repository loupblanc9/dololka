# Guide d'installation - Node.js et npm

## 🚨 Problème détecté

Node.js et npm ne sont pas installés sur votre système. Voici comment les installer.

## 📥 Installation de Node.js (Windows)

### Option 1 : Installation via le site officiel (Recommandé)

1. **Télécharger Node.js**
   - Allez sur : https://nodejs.org/
   - Téléchargez la version **LTS** (Long Term Support)
   - Choisissez le fichier `.msi` pour Windows

2. **Installer Node.js**
   - Double-cliquez sur le fichier téléchargé
   - Suivez l'assistant d'installation
   - **Important** : Cochez l'option "Add to PATH" si elle est proposée

3. **Vérifier l'installation**
   - Ouvrez un nouveau terminal PowerShell
   - Exécutez :
   ```powershell
   node --version
   npm --version
   ```
   - Vous devriez voir les numéros de version

### Option 2 : Installation via Chocolatey (si installé)

```powershell
choco install nodejs-lts
```

### Option 3 : Installation via Winget (Windows 10/11)

```powershell
winget install OpenJS.NodeJS.LTS
```

## ✅ Après l'installation

1. **Fermez et rouvrez PowerShell** (important pour que le PATH soit mis à jour)

2. **Vérifiez l'installation** :
   ```powershell
   node --version
   npm --version
   ```

3. **Installez les dépendances du projet** :
   ```powershell
   npm install
   ```

4. **Lancez le serveur de développement** :
   ```powershell
   npm run dev
   ```

## 🎨 Alternative : Visualiser sans Node.js

Si vous voulez voir le design **immédiatement** sans installer Node.js :

1. **Ouvrez le fichier `preview.html`** dans votre navigateur
   - Double-cliquez sur `preview.html`
   - Ou faites un clic droit → "Ouvrir avec" → Chrome/Firefox/Edge

2. Ce fichier utilise les CSS statiques et montre :
   - Tous les composants
   - Aperçu de la page d'accueil
   - Aperçu de la page produit
   - Palette de couleurs
   - Typographie

## 📋 Résumé

- **Pour voir le design maintenant** : Ouvrez `preview.html` dans votre navigateur
- **Pour développer avec Next.js** : Installez Node.js puis `npm install` et `npm run dev`

## 🆘 Problèmes courants

### "node n'est pas reconnu" après installation
- Fermez et rouvrez PowerShell
- Vérifiez que Node.js est dans le PATH : `$env:PATH`

### Erreur de permissions
- Exécutez PowerShell en tant qu'administrateur
- Ou utilisez `nvm-windows` pour gérer les versions de Node.js

### Version incorrecte
- Installez la version LTS (Long Term Support)
- Évitez les versions "Current" qui peuvent être instables
