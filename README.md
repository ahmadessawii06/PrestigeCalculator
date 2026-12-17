# Prestige Calculator

Plan a Prestige upgrade from either direction. Enter a target to see its cost and rewards, or enter a budget to find the highest level you can afford.

Built with HTML, CSS, and vanilla JavaScript. Runs directly in your browser.

[Open the live Prestige Calculator](https://ahmadessawii06.github.io/PrestigeCalculator/)

## Quick start

Open `index.html` in your browser and use the tabs at the top to switch between calculators.

| Calculator | What to enter | What you get |
| --- | --- | --- |
| **Target calculator** | Your current Prestige and a higher target | Instant totals for balance, tokens, and keys. Open **Detailed Results** for the per-level breakdown. |
| **Budget calculator** | Your current Prestige and a balance such as `750B` or `10T` | The highest reachable Prestige, levels gained, balance spent and remaining, and tokens earned. |

Click **Calculate** or press **Enter** to run either calculator. In the budget calculator, **B** means billion and **T** means trillion. Decimal amounts such as `1.5T` are supported.

The calculators work offline, including the dark theme, pixel icons, and bundled Monocraft font.

## GitHub Pages

In **Settings → Pages**, choose **Deploy from a branch** and select **main** and **/ (root)**. The static files are published directly, with `.nojekyll` to bypass Jekyll. Both calculators use relative paths so they work under the repository's Pages URL.

## Screenshots

### Calculator

![Prestige Calculator with fields for the current and target levels and a Calculate button](docs/screenshots/calculator.png)

### Results for Prestige 8 to 12

![Summary and per-level results showing 420 billion in required balance, 2.90 million tokens, and 3 keys across 4 levels](docs/screenshots/results.png)

### Budget calculator

![A budget of 10T at Prestige 56 reaches Prestige 71, spends 9.6T, leaves 400B, and earns 51 million tokens](docs/screenshots/budget.png)

## How the calculation works

The calculator applies these rules to each level after your current Prestige, up to and including the target.

| Metric | Rule |
| --- | --- |
| Required balance | 10 billion × Prestige level |
| Earned tokens | 250,000 + 50,000 × (Prestige level − 1) |
| Earned keys | 1 per level from Prestige 10 onward |

For a run from **8 to 12**, the table covers levels **9, 10, 11, and 12**. The totals are **420 billion** in required balance, **2.90 million** tokens, and **3** keys.

With **10T** at Prestige **56**, you can reach **71**. Those 15 levels cost **9.6T** and earn **51 million tokens**, leaving **400B**. Prestige **72** costs **720B**, so you need another **320B** to reach it.

## Project structure

```text
.
├── index.html          # Target calculator
├── budget.html         # Budget calculator
├── assets/
│   └── fonts/          # Monocraft font and license
├── css/
│   └── styles.css      # Dark theme and responsive layout
├── js/
│   ├── prestige.js     # Shared cost, reward, and budget calculations
│   ├── calculator.js   # Target results and expandable details
│   └── budget.js       # Budget form and result cards
├── docs/
│   └── screenshots/   # Browser screenshots used in this README
└── README.md
```

## Credits

Developed by **0bilal** and **vMjram**.

The interface uses [Monocraft by Idrees Hassan](https://github.com/IdreesInc/Monocraft), distributed under the [SIL Open Font License 1.1](assets/fonts/Monocraft-OFL.txt).
