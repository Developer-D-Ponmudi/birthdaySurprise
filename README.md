# Interactive Birthday Surprise 🎁

A premium, cinematic birthday experience that feels like a personalized surprise.

## 🚀 Installation & Local Development

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Run the development server:**
   ```bash
   npm run dev
   ```

3. **Build the project:**
   ```bash
   npm run build
   ```

## 📸 Adding Photos

Place all your photos inside the `public/assets/images/` directory.

- The main photo should be named `main.jpg` (or update the path in config).
- Memory gallery photos should be added there as well (e.g., `photo1.jpg`, `photo2.jpg`).

## ✍️ Changing Name & Messages

All editable content is located in **one file**.
Open `src/config/birthdayConfig.js` and modify:
- `name`: The birthday person's name.
- `mainImage`: The path to the main photo.
- `memories`: An array of paths to the memory photos.
- `predictions`: Custom predictions for the fortune wheel and cards.

## 🎵 Adding Music

To add background music, place an MP3 file named `birthday.mp3` inside the `public/assets/music/` directory. The player is designed to gracefully hide errors if no music file is present, but if present, it will play after the user clicks the first button.

## 🌍 GitHub Pages Deployment

The project is pre-configured for GitHub Pages.

1. Create a GitHub repository and push this code.
2. Run the deployment script:
   ```bash
   npm run deploy
   ```
3. Your cinematic birthday surprise is now live!
