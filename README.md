# The "Kal Se Pakka" Delusion Index 🎆🧾

**An interactive 90-second Behavioral Economics & Cognitive Time-Perception field study measuring the New Year's Eve "Fresh Start Effect" across the midnight threshold.**

🔗 **Live Experiment:** [[https://github.io](https://github.io)](https://ahanacd.github.io/kal-se-pakka/)

---

## 📖 Overview & Research Question

Every December 31st, millions of people experience a surge of temporal optimism—swearing that a brand-new lifestyle begins tomorrow (*"Kal se pakka"*). Yet empirical habit-survival studies show that nearly **81% of New Year's resolutions fail within six weeks**.

This lightweight, mobile-first web experiment tests whether crossing the **12:00 AM IST midnight boundary** genuinely upgrades self-control—or merely inflates overconfidence while warping internal time perception:

1. **Overconfidence Calibration (Brier Score):** Participants wager virtual *Laddoo Coins* on the survival odds of two sworn 2027 resolutions through Valentine's Day (Feb 14), benchmarked against the empirical ~19% 6-week survival rate.
2. **Present Bias & Hyperbolic Discounting:** Participants face a pre-midnight temptation trap—accepting an instant guaranteed payout (`+350 coins`) versus risking their wager on their "2027 Future Self."
3. **Internal Neural Pacemaker Drift:** A silent, distraction-laced 10-second mental time-estimation task measuring whether pre-midnight arousal accelerates internal time perception (*under-production*) and post-midnight fatigue slows it down (*over-production*).
4. **2027 Time-Capsule Receipt & Archetype Classification:** Generates a downloadable PNG receipt classifying players into behavioral archetypes (*The "Kal Se Pakka" Maximalist*, *The Aloo-Posto Realist*, *The Midnight Fence-Sitter*, or *The 12:05 AM Zombie*).

---

## 🛠️ Tech Stack & Architecture

- **Frontend:** Vanilla HTML5, CSS3 (multi-stage dynamic themes, custom `Jersey 15` & `Cormorant Garamond` typography, HTML5 Canvas receipt generator), and JavaScript (`performance.now()` sub-millisecond timing).
- **Data Pipeline:** Serverless POST webhook streaming anonymous session payloads (`session_hash`, `mins_to_midnight`, `arousal_score`, `wager_pct`, `bribe_accepted`, `estimated_sec`, `clock_error`) into **Google Sheets** via **Google Apps Script**.
- **Privacy & Ethics:** Zero personally identifiable information (PII) is collected. Each session generates a client-side random hash and repeat-play flag via `localStorage` to support paired pre-/post-midnight comparisons.

---

## 📊 Econometric & Statistical Pipeline

Data collected across the NYE transition window is analyzed in Python (`pandas`, `scipy`, `statsmodels`, `scikit-learn`) using:
- **Calibration Scoring:** Mean Brier Score and overconfidence bias ($\text{Wager}\% - 19\%$).
- **Boundary Discontinuity:** Mann-Whitney $U$ and paired Wilcoxon signed-rank tests comparing pre-midnight vs. post-midnight cohorts.
- **Time-Warp Curve:** Regression of internal clock drift ($\hat{t} - 10.0\text{s}$) against distance from midnight ($\Delta t_{\text{midnight}}$) and evening arousal state.
- **Behavioral Clustering:** $K$-Means segmentation across wager confidence, present-bias bribe uptake, and pacemaker error.

---

## 🚀 Running Locally

```bash
git clone https://github.com
cd kal-se-pakka
# Open index.html in any modern browser or serve with Live Server
```

---

## 👩‍💻 Author

**Ahana Chanda**  
*Behavioral Economics & Data Science Field Study • NYE 2026–2027*
