# The "Kal Se Pakka" Delusion Index 🎆🧾

**An interactive 90-second Behavioral Economics & Cognitive Time-Perception field study measuring the New Year's Eve "Fresh Start Effect" across the midnight threshold.**

🔗 **Live Experiment:** https://ahanacd.github.io/kal-se-pakka/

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

---

## 📈 Empirical Pilot Report (NYE 2026–2027, N = 12)

Data was collected across a 91-minute natural boundary window (`-44 mins` pre-midnight to `+47 mins` post-midnight IST, including 6 paired repeat rematches):

- **Low-Friction Cynicism vs. Active Overconfidence:** On an independent Instagram Story poll (`n = 10`), only **20% (2/10)** voted *"Kal se pakka"* while **80% (8/10)** openly tapped *"Lying to myself"*. Yet among participants who clicked through to the incentive game (`N = 12`), **0% (0/12)** accepted the guaranteed `+350` coin bribe—and mean Feb 14 survival confidence reached **73.1%** (`+54.1%` overconfidence bias above the 19% empirical base rate; Mean Brier Error = `0.296`).
- **Default Anchoring:** **83.3% (10/12)** of participants locked in directly at the `75%` default slider anchor (`Mann-Whitney U = 16.50, p = 0.4773` pre- vs. post-midnight).
- **Internal Pacemaker Drift:** Subjective 10-second intervals expanded to a mean of `12.93s` (`+2.93s` drift; `Mann-Whitney U = 24.00, p = 0.0636` pre- vs. post-midnight), classifying **75% (9/12)** of late-night players into the *12:05 AM Zombie* profile.


```

---

## 👩‍💻 Author

**Ahana Chanda**  
*Behavioral Economics & Data Science Field Study • NYE 2026–2027*
