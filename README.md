# Aether Clicker

Aether Clicker is a small browser-based clicker game (HTML/CSS/JS). This repository contains the static site in `src/` and a minimal Node `package.json` for local serving.

Quick start

- Install node deps (optional, `serve` script uses `npx` so this is optional):
  ```powershell
  npm install
  ```
- Serve locally (available on LAN):
  ```powershell
  npm run serve
  ```

Project layout

- `src/` — all site files (HTML, CSS, JS, assets)
- `package.json` — small npm manifest with `serve` script

Creating a GitHub repository and publishing

1. (Locally) Initialize git and push to GitHub (example using the GitHub CLI):
   ```powershell
   git init
   git add .
   git commit -m "Initial commit"
   gh repo create your-username/aether-clicker --public --source=. --remote=origin --push
   ```

2. To publish on GitHub Pages (manual):
   - In the repository Settings → Pages, select branch `gh-pages` (or `main`) and folder `/ (root)` depending on your workflow.

Notes

- Visit logging and admin panel are implemented client-side (localStorage). IP lookup is done via a public API from the visitor's browser.
- Feel free to change the LICENSE or README content as needed.

License

This project is provided under the MIT License (see `LICENSE`).
# Fun Clicker Game

Welcome to the Fun Clicker Game! This project is a simple yet engaging clicker game that allows players to earn points by clicking a button. As players progress, they can unlock new levels and features.

## Project Structure

The project is organized as follows:

```
fun-clicker-game
├── src
│   ├── index.html        # Main HTML document for the game
│   ├── css
│   │   └── styles.css    # Styles for the game interface
│   ├── js
│   │   └── main.js       # JavaScript code for game logic
│   ├── assets
│   │   ├── sounds        # Directory for sound files
│   │   └── fonts         # Directory for custom font files
│   └── data
│       └── levels.json   # JSON data for game levels
├── package.json          # npm configuration file
├── .gitignore            # Files and directories to ignore in version control
└── README.md             # Project documentation
```

## Getting Started

To get started with the Fun Clicker Game, follow these steps:

1. **Clone the repository**:
   ```
   git clone <repository-url>
   ```

2. **Navigate to the project directory**:
   ```
   cd fun-clicker-game
   ```

3. **Open the `src/index.html` file in your web browser** to start playing the game.

## How to Play

- Click the main button to earn points.
- As you accumulate points, you can unlock new levels and features.
- Keep track of your score and try to reach the highest level!

## Contributing

If you would like to contribute to the Fun Clicker Game, feel free to submit a pull request or open an issue for any suggestions or improvements.

## License

This project is open-source and available under the [MIT License](LICENSE).