---
title: "How Leonardo compared two theories of falling bodies"
date: 2026-12-20 12:10:00 +0000
description: "A century before Galileo, Leonardo da Vinci plotted two competing laws of gravity on a single line of 37 tiny dots. The predictions first differ by one dot; two steps later, one has more than doubled the other. Print editions flattened the diagram and hid the proof."
topics: [History, Physics]
tags: [Leonardo, mechanics]
thumbnail: /assets/images/leonardo/four.jpg
image:
  path: /assets/images/leonardo/og-falling-pellets.jpg
  width: 1200
  height: 630
  alt: "How Leonardo compared two theories of falling bodies: Codex Atlanticus f. 398r 37-dot scale showing the one-dot divergence."
---

Turn on a kitchen tap and watch a thin stream of water fall into the sink. By the time the water hits the basin, the stream is visibly narrower than it was at the spout, even though the exact same volume of water passes both ends every second.

Around 1500, more than a century before Galileo published the modern law of falling bodies, Leonardo da Vinci found a clean way to take that falling stream apart in his head. Replace the continuous water with tiny lead pellets released one on every steady beat. Once the pellets start hitting the bottom, you hear the same steady beat there too. Yet freeze all the pellets in midair at a single instant, and they are no longer evenly spaced. A pellet near the bottom has been falling longer and moving faster, so it pulls farther ahead of the pellet behind it. The gaps open up from top to bottom.

On [folio 398r of the Codex Atlanticus]({{ '/assets/images/leonardo/sources/atlanticus-398r-eleo.jpg' | relative_url }}) ([e-Leo transcription](https://www.leonardodigitale.com/sfoglia/codice-atlantico/0398-r/)) in Milan’s Biblioteca Ambrosiana, Leonardo paused and wrote *Qui nasce un dubbio*: “Here a doubt arises.” How fast do those gaps actually open up? Does each gap grow by one steady step (`1, 2, 3, 4, 5...`, an **arithmetic progression**), or does each gap **double** (`1, 2, 4, 8, 16...`, a **geometric progression**)?

<figure class="folio folio-portrait">
  <input id="overview-398r-guide" type="checkbox" checked>
  <label for="overview-398r-guide">Locate the hidden 37-dot scale on folio 398r</label>
  <a class="folio-frame" href="{{ '/assets/images/leonardo/sources/atlanticus-398r-eleo.jpg' | relative_url }}">
    <img src="{{ '/assets/images/leonardo/398r-overview.jpg' | relative_url }}" width="660" height="800" alt="Lower-left section of Codex Atlanticus folio 398r showing large falling circles beside a vertical line of 37 tiny dots.">
    <svg class="callout-marks" viewBox="0 0 660 800" aria-hidden="true" fill="none">
      <rect x="116" y="300" width="80" height="394" rx="10" stroke="#64748b" stroke-width="3" stroke-dasharray="9 6"/>
      <rect x="14" y="708" width="268" height="38" rx="8" fill="#fffdf9" fill-opacity="0.94" stroke="#64748b" stroke-width="2"/>
      <text x="148" y="734" fill="#334155" font-size="18" font-weight="600" text-anchor="middle">Large falling-pellet circles</text>
      <rect x="198" y="152" width="96" height="488" rx="10" stroke="#b91c1c" stroke-width="4"/>
      <line x1="294" y1="168" x2="316" y2="168" stroke="#b91c1c" stroke-width="2.5"/>
      <rect x="316" y="146" width="322" height="44" rx="8" fill="#fffdf9" fill-opacity="0.94" stroke="#b91c1c" stroke-width="2.5"/>
      <text x="477" y="175" fill="#991b1b" font-size="19" font-weight="700" text-anchor="middle">Hidden 37-dot comparison scale</text>
    </svg>
  </a>
  <figcaption>Detail of Codex Atlanticus f. 398r, original orientation (click image for our <a href="{{ '/assets/images/leonardo/sources/atlanticus-398r-eleo.jpg' | relative_url }}">local full-page scan</a>; <a href="https://teche.museogalileo.it/leonardo/foglio/index.html?num=ATL.0795.1&amp;lang=it">Museo Galileo catalogue</a>). Most readers notice the large falling circles on the left; the real calculation hides in the thin trail of 37 dots beside them.</figcaption>
</figure>

**Historians have known about Leonardo’s written doubt for over a century, yet the visual comparison tucked beside it disappeared in print.**

Three concrete things hid how Leonardo worked this out on paper:

1. **The standard 1894 print edition flattened the diagram.** When Giovanni Piumati transcribed folio 398r ([p. 456](https://bibdig.museogalileo.it/tecanew/opera?bid=395631_1&seq=476)), he omitted the trail of dots entirely and lined up the outer `4` level with the inner `3`, wiping out the exact one-dot offset where the two theories first part ways.
2. **Later redrawings drifted by a single dot.** Even careful modern engineering drawings kept 37 marks yet shifted one boundary near the bottom by a single space, breaking Leonardo’s arithmetic.
3. **One crucial dot near the top is nearly invisible.** Without checking early photographic facsimiles alongside modern high-resolution scans, you miss a faint dot above *d* and lose the exact interval count.

**Uncovering this 37-dot scale matters because it catches Leonardo testing two competing mathematical laws of gravity on a single shared ruler.** By measuring pixel-by-pixel ink peaks across three separate manuscript photographs and running an independent combinatorial test in Python, **we recovered how Leonardo mapped both progressions onto the exact same 36-space trail.** The two predictions first disagree by a single dot at the third interval; just two intervals later, one prediction has more than doubled the other (**31 spaces against 15**).

Here is how the evidence locks together, step by step.

## 1. The “misplaced” 4 that splits the two theories apart

Zoom straight into the upper half of that vertical dot trail on folio 398r, reflected horizontally so Leonardo’s mirror writing reads from left to right. Letters (`a` through `i`) run down one side of the dots, and two columns of numbers run down the other: an **inner column** counting steadily `1, 2, 3, 4, 5, 6, 7, 8`, and an **outer column** doubling `1, 2, 4, 8, 16`.

Look closely at the third interval, right around the letter *d*. Both progressions start the same way: one space, then two spaces, bringing both to position 3 at the letter *c*. On the next beat, the two laws disagree for the very first time:

- Under the **arithmetic rule** (inner column), the third interval is **3 spaces** long, landing at position 6, level with the letter *d*.
- Under the **geometric rule** (outer column), the third interval doubles to **4 spaces**, so it must land at position **7**, exactly **one dot below *d***.

Zoom in on Leonardo’s ink, and that is precisely where the small cross-shaped outer **4** points. Two tiny ink dashes link that outer `4` straight across to the unlettered dot sitting one space below *d*.

<figure class="folio folio-portrait">
  <input id="four-guide" type="checkbox" checked>
  <label for="four-guide">Highlight the one-dot split below d</label>
  <a class="folio-frame" href="{{ '/assets/images/leonardo/four.jpg' | relative_url }}">
    <img src="{{ '/assets/images/leonardo/four.jpg' | relative_url }}" width="810" height="720" loading="lazy" alt="Close view of the angled 3 beside the letter d, a small cross-shaped 4 farther left one level lower, and another 4 beside e.">
    <svg class="callout-marks" viewBox="0 0 810 720" aria-hidden="true" fill="none">
      <circle cx="454" cy="236" r="24" stroke="#64748b" stroke-width="3.5" stroke-dasharray="7 5"/>
      <line x1="478" y1="232" x2="508" y2="212" stroke="#64748b" stroke-width="2.5"/>
      <rect x="508" y="190" width="276" height="40" rx="8" fill="#fffdf9" fill-opacity="0.94" stroke="#64748b" stroke-width="2"/>
      <text x="646" y="217" fill="#334155" font-size="21" font-weight="600" text-anchor="middle">Faint dot (above d)</text>
      <rect x="308" y="294" width="68" height="114" rx="10" stroke="#006454" stroke-width="4"/>
      <rect x="560" y="252" width="114" height="122" rx="10" stroke="#006454" stroke-width="4"/>
      <line x1="376" y1="322" x2="560" y2="322" stroke="#006454" stroke-width="2.5" stroke-dasharray="8 6"/>
      <rect x="14" y="246" width="276" height="42" rx="8" fill="#fffdf9" fill-opacity="0.94" stroke="#006454" stroke-width="2.5"/>
      <text x="152" y="274" fill="#006454" font-size="21" font-weight="700" text-anchor="middle">Inner 3 lands at d (dot 6)</text>
      <rect x="108" y="366" width="124" height="78" rx="10" stroke="#b91c1c" stroke-width="4.5"/>
      <circle cx="448" cy="400" r="24" stroke="#b91c1c" stroke-width="4"/>
      <line x1="232" y1="400" x2="424" y2="400" stroke="#b91c1c" stroke-width="3.5"/>
      <rect x="488" y="382" width="308" height="74" rx="8" fill="#fffdf9" fill-opacity="0.94" stroke="#b91c1c" stroke-width="2.5"/>
      <text x="642" y="414" fill="#991b1b" font-size="21" font-weight="700" text-anchor="middle">Outer 4 points 1 dot</text>
      <text x="642" y="442" fill="#991b1b" font-size="21" font-weight="700" text-anchor="middle">below d (dot 7)</text>
    </svg>
  </a>
  <figcaption>Detail of the <a href="{{ '/assets/images/leonardo/sources/atlanticus-398r-dots.jpg' | relative_url }}">line of dots</a> on folio 398r, reflected for reading (local copy). The lower cross-shaped 4 at bottom center belongs to the inner column beside <em>e</em>. Piumati’s <a href="https://bibdig.museogalileo.it/tecanew/opera?bid=395631_1&amp;seq=476">1894 printed text, p. 456</a> flattened this offset; the <a href="{{ '/assets/images/leonardo/sources/atlanticus-398r-hoepli.jpg' | relative_url }}">Hoepli photographic plate</a> preserves it.</figcaption>
</figure>

<p class="step-takeaway"><strong>Step 1 takeaway:</strong> The outer cross-shaped <code>4</code> is not sloppy placement: Leonardo deliberately pointed it one dot below <em>d</em> because <code>1 + 2 + 4 = 7</code> beats <code>1 + 2 + 3 = 6</code> by exactly one space.</p>

## 2. Reading all 37 dots on one shared ruler

Try switching off both colored guides below to check Leonardo’s dots yourself. Start at the top mark (*a*) as zero and count one space each time you hit the next dot, even where a pen stroke crosses it. From *a* down to the final stroke at *i*, there are **37 marked positions**, making **36 spaces**.

{% include pellet-scale.html %}

| Column on 398r | Lengths of successive gaps | Cumulative dot positions from top |
| --- | --- | --- |
| **Inner (Arithmetic)**, beside *b* to *i* | `1, 2, 3, 4, 5, 6, 7, 8` | `1, 3, 6, 10,` **15**`, 21, 28, 36` |
| **Outer (Geometric)** | `1, 2, 4, 8, 16` | `1, 3,` **7**`,` **15**`,` **31** |

Notice how tightly the lower marks verify the whole ruler without guessing:

- At the letter ***f*** (dot 15), **both series briefly collide**: the inner `5` and the outer `8` both end right at *f*. Count back 5 spaces from *f* and you hit *e* (dot 10). Count back 8 spaces from *f* and you land straight on dot 7, the exact unlettered dot below *d* where the outer `4` pointed (from *d* itself the distance would be 9).
- Next, double the outer gap one more time to **16 spaces**. Starting from *f* (dot 15), sixteen spaces down lands on **dot 31**. Between *h* (dot 28) and *i* (dot 36), Leonardo drew seven unlettered dots. Only the **third dot below *h*** equals 31.

Zoom into the foot of the line (now unreflected, in Leonardo’s original orientation, so `16` reads normally). A short pen dash beside `16` points directly at that exact third dot below *h*.

<figure class="folio folio-portrait">
  <input id="sixteen-guide" type="checkbox" checked>
  <label for="sixteen-guide">Highlight 16 pointing to dot 31</label>
  <a class="folio-frame" href="{{ '/assets/images/leonardo/sixteen.jpg' | relative_url }}">
    <img src="{{ '/assets/images/leonardo/sixteen.jpg' | relative_url }}" width="810" height="1080" loading="lazy" alt="A short dash beside 16 points to the third dot below the horizontal stroke at h. Five spaces remain before i.">
    <svg class="callout-marks" viewBox="0 0 810 1080" aria-hidden="true" fill="none">
      <line x1="184" y1="180" x2="438" y2="180" stroke="#006454" stroke-width="3" stroke-dasharray="8 6"/>
      <rect x="448" y="138" width="334" height="44" rx="8" fill="#fffdf9" fill-opacity="0.94" stroke="#006454" stroke-width="2.5"/>
      <text x="615" y="168" fill="#006454" font-size="22" font-weight="700" text-anchor="middle">h / inner 7 (dot 28)</text>
      <circle cx="374" cy="460" r="24" stroke="#b91c1c" stroke-width="4.5"/>
      <rect x="408" y="380" width="280" height="110" rx="10" stroke="#b91c1c" stroke-width="4.5"/>
      <rect x="22" y="424" width="318" height="74" rx="8" fill="#fffdf9" fill-opacity="0.94" stroke="#b91c1c" stroke-width="2.5"/>
      <text x="181" y="456" fill="#991b1b" font-size="22" font-weight="700" text-anchor="middle">Dot 31: 3rd dot below h</text>
      <text x="181" y="484" fill="#991b1b" font-size="21" font-weight="700" text-anchor="middle">(15 + 16 = 31)</text>
      <line x1="210" y1="952" x2="442" y2="952" stroke="#006454" stroke-width="3" stroke-dasharray="8 6"/>
      <rect x="456" y="924" width="328" height="44" rx="8" fill="#fffdf9" fill-opacity="0.94" stroke="#006454" stroke-width="2.5"/>
      <text x="620" y="954" fill="#006454" font-size="22" font-weight="700" text-anchor="middle">i / inner 8 (dot 36)</text>
    </svg>
  </a>
  <figcaption>Foot of the dot trail on 398r in original orientation (local copy). Five empty spaces remain between dot 31 and the final stroke at <em>i</em> (dot 36).</figcaption>
</figure>

Look at what the two columns show at a glance. Fix the distance at *f*: the geometric rule gets there in **4 beats**, the arithmetic rule takes **5**. Or fix the time at 5 beats: the arithmetic rule reaches **15**, while the geometric rule explodes to **31**. In just two beats after their one-dot disagreement, the gap between the two predictions has jumped from **1 space to 16**.

<p class="step-takeaway"><strong>Step 2 takeaway:</strong> Both rules collide at dot 15 (<em>f</em>), then the outer <code>16</code> points straight to the third unlettered dot below <em>h</em> (dot 31), proving both columns were plotted accurately onto one shared 36-space ruler.</p>

## 3. Stress-testing the faint dot and the dot count

We did not take the 37-dot count on faith. A physical millimeter ruler fails here because Leonardo drew the dots freehand: on [Museo Galileo’s high-resolution detail]({{ '/assets/images/leonardo/sources/atlanticus-398r-dots.jpg' | relative_url }}), individual spaces stretch from 21 pixels near the top to 37 pixels near the bottom.

To check whether the faint dot above *d* was real ink or paper noise, we ran three independent checks:

1. **Pixel-darkness profiling across three separate scans:** Tracing ink darkness down the dot trail recovered the peaks without assuming any math. A strict threshold missed the faint dot above *d* (leaving only two spaces from *c* to *d*, where the numeral `3` requires three). Checking the [19th-century Hoepli photographic plate](https://bibdig.museogalileo.it/tecanew/opera?bid=395631_2&pag=CDLXIV), Museo Galileo’s detail, and [e-Leo’s photograph]({{ '/assets/images/leonardo/sources/atlanticus-398r-eleo.jpg' | relative_url }}) confirmed the exact same **37 positions** on all three witnesses. An independent AI reader given only the image (with no count or rule) recovered both progressions too.
2. **The cover-the-top directional check:** Cover the drawing above *d*. For each of the nine remaining numerals (`3, 4, 4, 5, 6, 7, 8, 8, 16`), count **up** by its own number. Seven counts land straight on another labeled level without touching the faint dot. The remaining two (`3` at *d* and `4` one step below *d*) both predict a boundary three spaces above *d*. Uncover the top, include the faint dot, and you land directly on *c*. Count **down** instead, and zero of the nine numbers hit a labeled level. That proves each numeral marks the **bottom endpoint** of its interval.
3. **Blind combinatorial uniqueness check:** Even if you throw away the numerical values and column labels completely, requiring only two growing sequences starting at *c* (3) and meeting at *f* (15) leaves **only one possible partition out of 64**, recovering `[3, 4, 5, 6, 7, 8]` and `[4, 8, 16]` uniquely.

<details class="reading-test" markdown="1">
<summary>Verify the 37 positions and blind 64-way partition test in Python</summary>

[Download the 37 measured positions and labels (CSV)]({{ '/assets/data/leonardo/pellets.csv' | relative_url }}). Coordinates refer to the reflected 530 × 1440 pixel [Museo Galileo detail]({{ '/assets/images/leonardo/sources/atlanticus-398r-dots.jpg' | relative_url }}), with the faint dot above *d* at row 272.

```python
from itertools import pairwise, product

def gaps(stops):
    return [b - a for a, b in pairwise(sorted(stops))]

answers = []
for choices in product((0, 1), repeat=6):
    routes = [[3, 6, 15], [3, 15]]
    for place, side in zip([7, 10, 21, 28, 31, 36], choices):
        routes[side].append(place)
    a, b = map(gaps, routes)
    if a == sorted(a) and b == sorted(b):
        answers.append((a, b))
assert answers == [([3, 4, 5, 6, 7, 8], [4, 8, 16])]
```

The uniqueness depends on starting both series at *c* and meeting at *f*; it tests internal geometric consistency once the marked dots are fixed.

</details>

<p class="step-takeaway"><strong>Step 3 takeaway:</strong> Three independent photographic witnesses, a cover-the-top directional test, and an exhaustive 64-way combinatorial check all confirm the same 37 dots and uniquely recover both progressions.</p>

## 4. How later print editions and redrawings broke the arithmetic

Once you see how tight Leonardo’s 37-dot layout is, it becomes obvious why the comparison slipped past readers for over a century:

- **Giovanni Piumati (1894):** Omitted the dots in print and set the outer `4` beside `3`, erasing the one-dot offset at *d*.
- **Augusto Marinoni (1977):** In his [official commentary](https://teche.museogalileo.it/LeoService/Servizio/Leo/Foglio?num=ATL.0795.1), Marinoni recognized the two progressions as alternatives, while [e-Leo’s digital edition (block 9)](https://www.leonardodigitale.com/sfoglia/codice-atlantico/0398-r/) kept the numerals in sequence including `16` between *h* and *i*. Neither spelled out why the outer `4` and `16` point to those exact two unlettered dots.
- **Enzo Macagno (1989 and 2002):** The hydraulic engineer redrew Leonardo’s line in both his [1989 study (V–11, D8)](https://iro.uiowa.edu/view/delivery/01IOWA_INST/12811186640002771/13811798590002771#page=112) and his [2002 book (p. 130)](https://iro.uiowa.edu/view/delivery/01IOWA_INST/12811186670002771/13811798600002771#page=183). Both redrawings preserve 37 dots, yet shift the boundary at *h* one space early: instead of dividing the last 15 spaces into **7 and 8**, both redrawings give **6 and 9** (Macagno explicitly [described his drawings as interpretations](https://iro.uiowa.edu/view/delivery/01IOWA_INST/12811186670002771/13811798600002771#page=17)).

<p class="step-takeaway"><strong>Step 4 takeaway:</strong> Shifting a single dot in a redrawing or flattening a single numeral in print silently destroys the exact arithmetic Leonardo built into the manuscript.</p>

## 5. What a dot means in physics (and how Leonardo compares to Galileo)

What physical quantity does each space between dots represent? A companion drawing in Leonardo’s pocket notebook in Paris settles one easy misconception. On [Paris Manuscript M, folio 48r](https://www.leonardodigitale.com/sfoglia/manoscritto-m-dell-institut-de-france/0048-r/), Leonardo describes **only two** falling bodies, yet draws more and more small dots between successive levels down the right margin. The dots are **unit distance markers** dividing up the path of the fall, not separate pellets.

<figure class="folio folio-portrait">
  <input id="parism-guide" type="checkbox" checked>
  <label for="parism-guide">Highlight Leonardo’s distance-marker dots on Paris MS M 48r</label>
  <a class="folio-frame" href="{{ '/assets/images/leonardo/sources/paris-m-48r.jpg' | relative_url }}">
    <img src="{{ '/assets/images/leonardo/sources/paris-m-48r.jpg' | relative_url }}" width="866" height="1271" loading="lazy" alt="Paris Manuscript M folio 48r showing mirror-written notes on two falling bodies beside a vertical margin scale with increasing numbers of dots between circles.">
    <svg class="callout-marks" viewBox="0 0 866 1271" aria-hidden="true" fill="none">
      <rect x="596" y="138" width="144" height="824" rx="14" stroke="#b91c1c" stroke-width="4.5"/>
      <line x1="668" y1="962" x2="668" y2="1120" stroke="#b91c1c" stroke-width="3"/>
      <line x1="668" y1="1120" x2="612" y2="1120" stroke="#b91c1c" stroke-width="3"/>
      <rect x="148" y="1078" width="464" height="82" rx="9" fill="#fffdf9" fill-opacity="0.94" stroke="#b91c1c" stroke-width="2.5"/>
      <text x="380" y="1113" fill="#991b1b" font-size="22" font-weight="700" text-anchor="middle">Growing dot spacers measure</text>
      <text x="380" y="1143" fill="#991b1b" font-size="22" font-weight="700" text-anchor="middle">distance, not extra balls</text>
    </svg>
  </a>
  <figcaption>Leonardo da Vinci, Institut de France, Paris Manuscript M, f. 48r (local copy via e-Leo). Although the text describes only two bodies, Leonardo uses widening runs of dots down the right margin to mark off equal units of distance.</figcaption>
</figure>

Read the spaces on folio 398r as distances fallen from rest in equal time beats (as Leonardo’s passage headed *Difinizione* suggests, assigning stretch *ab* one unit of descent in one unit of time; [Carlo Pedretti](https://teche.museogalileo.it/LeoService/Servizio/Leo/Foglio?num=ATL.0813.1) showed that 398 and [407r](https://www.leonardodigitale.com/sfoglia/codice-atlantico/0407-r/) were originally two halves of one sheet, dated around 1500 or possibly closer to 1508). Now compare Leonardo’s two candidates against **Galileo’s true constant-acceleration law** (ignoring air resistance):

- **Leonardo’s arithmetic rule:** `1 + 2 + 3 + 4 + 5` = **15 units** after five beats.
- **Galileo’s true law (odd numbers):** `1 + 3 + 5 + 7 + 9` = **25 units** after five beats.
- **Leonardo’s geometric rule:** `1 + 2 + 4 + 8 + 16` = **31 units** after five beats.

Neither of Leonardo’s progressions hits Galileo’s 25: the true law of gravity sits squarely between them. (A second reading is also open: on [folio 398v](https://www.leonardodigitale.com/sfoglia/codice-atlantico/0398-v/) and [Paris MS M, 88r](https://www.leonardodigitale.com/sfoglia/manoscritto-m-dell-institut-de-france/0088-r/), Leonardo tracks differences in speed over equal heights, and no written unit on the dot scale forces one physical reading over the other.)

<p class="step-takeaway"><strong>Step 5 takeaway:</strong> Paris MS M 48r confirms Leonardo used dots to mark units of distance, and after five beats Galileo’s true law of free fall (25) falls right between Leonardo’s two plotted theories (15 and 31).</p>

## A century before Galileo, caught in 37 dots

Step back from the pixels and look at what Leonardo actually did on folio 398r.

He took a puzzle everyone has seen under a running faucet and turned it into a quantitative face-off between two rival laws of nature. Instead of arguing in words alone, he laid both formulas side by side on a single vertical scale of 37 tiny dots, pinpointed the exact dot where they first split (`7` vs. `6` right below *d*), tracked their crossing at *f* (dot 15), and watched them pull 16 spaces apart just two beats later (`31` vs. `15`).

The diagram does not give Leonardo credit for discovering Galileo’s law, and it leaves open whether each mark measures pure distance or a speed step. What it gives us is something just as revealing: a direct window into how Leonardo actually reasoned when his math reached a fork in the road.

Because both rules looked plausible on paper, Leonardo realized he needed a real physical experiment to freeze a falling stream of lead pellets in midair and measure the gaps directly. On [the other half of this very same sheet]({% post_url 2026-12-20-leonardos-missing-objection %}), he designed an ingenious trap to catch the pellets in flight, and then spotted a fatal flaw that editors erased from his treatise for four hundred years. (And the doubling sequence `1, 3, 7, 15, 31` from this diagram was the exact clue that led us to [his lost algorithm of mixtures]({% post_url 2026-12-20-leonardos-two-fives %}).)
