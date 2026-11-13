# DÉCOUPAGE supplementary material

Local, dependency-free supplementary website for **DÉCOUPAGE: Directorial
Audio-Visual Control for Long Multi-Shot Video Generation**.

## Preview

From this directory, run:

```bash
python3 -m http.server 4174
```

Then open `http://127.0.0.1:4174/`.

## Contents

- `index.html` — the complete supplementary page.
- `styles.css` — responsive page styling.
- `script.js` — prompt rendering, section ordering, and media interactions.
- `assets/long-form-cases.js` — screenplay text and media mapping for the four
  selected 60-second examples.
- `assets/videos/` — only the media displayed by the page.

The public presentation order is: 60-second results, 15-second results,
baseline comparisons, speaker assignment, lip-sync control, and the paper
abstract. The final two demonstrations are concise views of the Directorial
Lip-sync Mechanism. The lip-sync-control case compares standard generation,
our selective controller, and a retained `Skip A2V` structural ablation. The
Skip A2V note highlights the visible listener’s speech-like mouth movements
during off-screen dialogue in Shot 2 and the change in the character’s
appearance between Shots 2 and 4. Case 128 adds a matched comparison of Native,
Prompt-only, Skip A2V, and Ours.

The kitchen comparison uses the 15-second MiniMax-H3 native-format prompt
generation from 2026-11-09. The outpost comparison uses the 15-second generation
from 2026-11-08. The displayed scores and single-H20 generation times were measured
with 14.375-second clips. MOVA uses the first frame of those clips for conditioning.
