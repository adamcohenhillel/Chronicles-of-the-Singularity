---
title: "Reconstructing Leonardo’s lost algorithm"
date: 2026-12-20 12:30:00 +0000
description: "Around 1508, Leonardo da Vinci filled a notebook sheet with 47 stacked pairs of numbers and no instructions for generating them. Reconstructing one recursive rule explains every line, resolves a disputed digit, and predicts a detached sum of 255 on another part of the page."
topics: [History, Mathematics]
tags: [Leonardo, mathematics]
thumbnail: /assets/images/leonardo/fives.jpg
image:
  path: /assets/images/leonardo/og-two-fives.jpg
  width: 1200
  height: 630
  alt: "Reconstructing Leonardo’s lost algorithm: Codex Atlanticus f. 183v arithmetic tables with stacked pairs."
---

Most people know Leonardo da Vinci for paintings and flying machines. Far fewer realize that his notebooks also capture him wrestling with pure combinatorics: how many new combinations you can build by repeatedly mixing items in pairs.

Around 1508, on a large sheet now kept in Milan’s Biblioteca Ambrosiana as [folio 183v of the Codex Atlanticus]({{ '/assets/images/leonardo/sources/atlanticus-183v-full.jpg' | relative_url }}) ([e-Leo transcription](https://www.leonardodigitale.com/sfoglia/codice-atlantico/0183-v/)), Leonardo wrote a short question in Italian beside two sprawling grids of stacked numbers:

> *Se di 4 numeri si fa 21 mistione, che si farà di 8 mistioni?*
>
> If four numbers yield 21 mixtures, what will eight mixtures yield?

<figure class="folio folio-portrait">
  <input id="overview-183v-guide" type="checkbox" checked>
  <label for="overview-183v-guide">Map the four parts of folio 183v</label>
  <a class="folio-frame" href="{{ '/assets/images/leonardo/sources/atlanticus-183v-full.jpg' | relative_url }}">
    <img src="{{ '/assets/images/leonardo/183v-overview.jpg' | relative_url }}" width="790" height="1090" alt="Upper portion of Codex Atlanticus folio 183v showing Leonardo’s question, an irregular column ending in 123, an eight-entry triangle, and a detached addition of 127 plus 128 equals 255.">
    <svg class="callout-marks" viewBox="0 0 790 1090" aria-hidden="true" fill="none">
      <rect x="156" y="314" width="176" height="114" rx="8" stroke="#b91c1c" stroke-width="3.5"/>
      <line x1="196" y1="314" x2="196" y2="286" stroke="#b91c1c" stroke-width="2.5"/>
      <rect x="18" y="248" width="256" height="38" rx="8" fill="#fffdf9" fill-opacity="0.94" stroke="#b91c1c" stroke-width="2"/>
      <text x="146" y="274" fill="#991b1b" font-size="19" font-weight="700" text-anchor="middle">1. Leonardo’s question</text>
      <rect x="394" y="286" width="116" height="768" rx="10" stroke="#b91c1c" stroke-width="3.5"/>
      <line x1="510" y1="296" x2="526" y2="254" stroke="#b91c1c" stroke-width="2.5"/>
      <rect x="526" y="224" width="248" height="40" rx="8" fill="#fffdf9" fill-opacity="0.94" stroke="#b91c1c" stroke-width="2"/>
      <text x="650" y="250" fill="#991b1b" font-size="19" font-weight="700" text-anchor="middle">2. Column 1 (ends 123)</text>
      <rect x="52" y="452" width="296" height="398" rx="10" stroke="#006454" stroke-width="3.5"/>
      <line x1="198" y1="850" x2="198" y2="866" stroke="#006454" stroke-width="2.5"/>
      <rect x="24" y="866" width="348" height="40" rx="8" fill="#fffdf9" fill-opacity="0.94" stroke="#006454" stroke-width="2"/>
      <text x="198" y="892" fill="#006454" font-size="19" font-weight="700" text-anchor="middle">3. Triangle (ends 63+64, 63+65)</text>
      <rect x="518" y="764" width="84" height="78" rx="8" stroke="#006454" stroke-width="3.5"/>
      <line x1="560" y1="842" x2="560" y2="866" stroke="#006454" stroke-width="2.5"/>
      <rect x="506" y="866" width="268" height="40" rx="8" fill="#fffdf9" fill-opacity="0.94" stroke="#006454" stroke-width="2"/>
      <text x="640" y="892" fill="#006454" font-size="19" font-weight="700" text-anchor="middle">4. Detached 127+128=255</text>
    </svg>
  </a>
  <figcaption>Leonardo da Vinci, Biblioteca Ambrosiana, Codex Atlanticus f. 183v (formerly 65v-a), original orientation (click image for our <a href="{{ '/assets/images/leonardo/sources/atlanticus-183v-full.jpg' | relative_url }}">local full-page scan</a>; <a href="https://teche.museogalileo.it/leonardo/foglio/index.html?lang=en&amp;num=ATL.0366.1">Museo Galileo catalogue</a>).</figcaption>
</figure>

**For more than a century after these numbers appeared in print, nobody published the exact procedure that generates both tables.** Giovanni Piumati printed the figures in the 1894 Hoepli edition ([pages 112–14](https://bibdig.museogalileo.it/tecanew/opera?bid=395631_1&seq=132)). Eighty years later, in his [1975 official commentary](https://teche.museogalileo.it/LeoService/Servizio/Leo/Foglio?num=ATL.0366.1), Leonardo mathematics specialist Augusto Marinoni identified the six opening pairs and stopped there, writing *“Gli sviluppi successivi non sono così chiari”* (“The subsequent steps are less clear”).

Three traps kept Leonardo’s algorithm hidden on the page:

1. **Leonardo wrote down the numbers without writing down the rule.** Only stacked pairs survive, with no plus signs, no arrows, and no explanation of how one row feeds into the next.
2. **He flipped his handwriting direction halfway through the calculation.** The upper tables are in Leonardo’s usual right-to-left mirror script, while the bottom of the first column and the detached addition of 255 switch to normal left-to-right writing.
3. **The answer to the second table sits detached across the page.** No pen stroke connects the bottom of the eight-entry triangle (`63+64` and `63+65`) to the separate addition `127 + 128 = 255` sitting over next to the first column.

**Recovering this algorithm matters because it shows Leonardo designing and running a multi-step recursive procedure by hand.** Even better, it exposes a subtle design choice at the heart of his thinking. When two different mixtures produced the same numerical sum (`1 + 4 = 5` and `2 + 3 = 5`), Leonardo kept **both** fives alive instead of collapsing them into one. That single decision sends a ripple all the way down the sheet, producing an unexpected **30** and a final total of **123** that otherwise look like careless arithmetic errors.

We reconstructed the single rule that accounts for all **47 visible pairs** across both tables, resolves disputed digits by their downstream effects, and predicts the detached `127 + 128 = 255` sum on another part of the sheet. Here is how the proof builds, step by step.

## 1. How a search for falling water led straight to folio 183v

We did not start out looking for a mixtures algorithm. We arrived at folio 183v while investigating [Leonardo’s diagram of falling lead pellets]({% post_url 2026-12-20-leonardos-falling-pellets %}), where one marked sequence runs `1, 3, 7, 15, 31` (double the number and add one). We wanted to know whether Leonardo had ever written out the additions that produce that sequence elsewhere in his notebooks.

We searched 5,458 digitized transcriptions in e-Leo containing text, allowing for intervening figures and reversed order. The query returned 328 candidate sheets. Checking photographs quickly weeded out false hits: on [Codex Atlanticus 761r](https://www.leonardodigitale.com/sfoglia/codice-atlantico/0761-r/), the first four numbers were merely the tops of fractions. On [folio 970r]({{ '/assets/images/leonardo/sources/atlanticus-970r-sums.jpg' | relative_url }}), the doubling sums were real: Leonardo drew a line under 16 and 15 to get 31, then added 32 to 31 to get 63.

On folio 183v, `1, 3, 7, 15, 31` appeared again, yet scattered among dozens of other numerals. Going back to the high-resolution facsimile explained why: those numbers were the **leading entries** of successive rows in a triangle of stacked pairs, right next to a second, weirder column where `3, 7, 15` suddenly led to **30** instead of 31.

<p class="step-takeaway"><strong>Step 1 takeaway:</strong> A corpus-wide search for the sequence <code>1, 3, 7, 15, 31</code> landed us on folio 183v and flagged the anomaly that cracked the page open: beside a regular table reaching 31 sits a second table where <code>3, 7, 15</code> produces <strong>30</strong>.</p>

## 2. The six starting pairs (and why two fives appear)

Leonardo began his first calculation with the four numbers `1, 2, 3, 4` and listed all six ways of combining them in pairs. He wrote those six pairs twice at the top of the sheet: once side by side and once stacked vertically, one number above the other.

<figure class="folio">
  <input id="pairs-guide" type="checkbox" checked>
  <label for="pairs-guide">Highlight the four starting numbers and six pairs</label>
  <a class="folio-frame" href="{{ '/assets/images/leonardo/pairs.jpg' | relative_url }}">
    <img src="{{ '/assets/images/leonardo/pairs.jpg' | relative_url }}" width="1560" height="740" loading="lazy" alt="The numbers 1 through 4 above six pairings in two arrangements, side by side and stacked.">
    <svg class="callout-marks" viewBox="0 0 1560 740" aria-hidden="true" fill="none">
      <rect x="992" y="250" width="458" height="114" rx="12" stroke="#b91c1c" stroke-width="5"/>
      <rect x="1028" y="108" width="386" height="48" rx="9" fill="#fffdf9" fill-opacity="0.94" stroke="#b91c1c" stroke-width="3"/>
      <text x="1221" y="140" fill="#991b1b" font-size="27" font-weight="700" text-anchor="middle">Start: 1, 2, 3, 4</text>
      <rect x="984" y="426" width="352" height="304" rx="12" stroke="#b91c1c" stroke-width="5"/>
      <line x1="964" y1="564" x2="984" y2="564" stroke="#b91c1c" stroke-width="3"/>
      <rect x="652" y="540" width="312" height="48" rx="9" fill="#fffdf9" fill-opacity="0.94" stroke="#b91c1c" stroke-width="3"/>
      <text x="808" y="572" fill="#991b1b" font-size="25" font-weight="700" text-anchor="middle">6 stacked pairs</text>
      <rect x="296" y="266" width="372" height="184" rx="12" stroke="#006454" stroke-width="4" stroke-dasharray="12 8"/>
      <rect x="688" y="280" width="278" height="46" rx="9" fill="#fffdf9" fill-opacity="0.94" stroke="#006454" stroke-width="2.5"/>
      <text x="827" y="311" fill="#006454" font-size="24" font-weight="700" text-anchor="middle">Same 6 pairs</text>
    </svg>
  </a>
  <figcaption>Codex Atlanticus 183v, reflected horizontally so Leonardo’s mirror writing reads left to right. The cross-shaped numeral is a Renaissance 4. Hoepli facsimile via Museo Galileo (local copy).</figcaption>
</figure>

Following Leonardo’s stacked arrangement and supplying the plus signs gives six sums in order:

| Pairs from `1, 2, 3, 4` | Resulting sums |
| --- | --- |
| `1 + 2`, `1 + 3`, `1 + 4` | **3, 4, 5** |
| `2 + 3`, `2 + 4` | **5, 6** |
| `3 + 4` | **7** |

Notice what just happened in the middle of that list. Two different pairings produce the exact same numerical sum: `1 + 4 = 5` and `2 + 3 = 5`. Keeping every pair in order yields six numbers: **`3, 4, 5, 5, 6, 7`**.

<p class="step-takeaway"><strong>Step 2 takeaway:</strong> Pairing <code>1, 2, 3, 4</code> generates six sums, <code>3, 4, 5, 5, 6, 7</code>, with the number <strong>5</strong> appearing twice from two distinct combinations.</p>

## 3. The line that kills the obvious explanation (`7 over 8`, twice)

At first glance, there is a simple way to explain Leonardo’s claim of **21 mixtures**. Take the six opening pairs and pair *them* two at a time: that gives 15 more pairings (`6 + 15 = 21`).

The first five stacks right below the opening setup look compatible with that naive idea: Leonardo writes `3` five times, paired in order with `4, 5, 5, 6, 7`. If he were simply walking through all pairings of that same list, the very next pair after `3` with `7` would have to be **`4` with `5`**.

Look at the manuscript right below the crossed-out trial. Leonardo did **not** write `4` over `5`. He wrote **`7` over `8`**, and then wrote **`7` over `8`** a second time.

<figure class="folio">
  <input id="pair-guide" type="checkbox" checked>
  <label for="pair-guide">Mark the repeated pairs</label>
  <a class="folio-frame" href="{{ '/assets/images/leonardo/fives.jpg' | relative_url }}">
    <img src="{{ '/assets/images/leonardo/fives.jpg' | relative_url }}" width="1300" height="1013" loading="lazy" alt="At upper left, two stacks read as 3 over 5. Below the crossed-out trial are two stacks of 7 over 8. At right, the question and a triangle of pairs.">
    <svg class="callout-marks" viewBox="0 0 1300 1013" aria-hidden="true" fill="none">
      <rect x="246" y="13" width="117" height="145" rx="16" stroke="#006454" stroke-width="5"/>
      <rect x="105" y="163" width="118" height="121" rx="16" stroke="#006454" stroke-width="5"/>
      <line x1="223" y1="252" x2="254" y2="306" stroke="#006454" stroke-width="3"/>
      <line x1="305" y1="158" x2="335" y2="292" stroke="#006454" stroke-width="3"/>
      <rect x="240" y="292" width="218" height="44" rx="9" fill="#fffdf9" fill-opacity="0.94" stroke="#006454" stroke-width="3"/>
      <text x="349" y="322" fill="#006454" font-size="24" font-weight="700" text-anchor="middle">Two 3+5 pairs</text>
      <rect x="86" y="452" width="154" height="202" rx="14" stroke="#64748b" stroke-width="3.5" stroke-dasharray="10 7"/>
      <line x1="240" y1="554" x2="256" y2="554" stroke="#64748b" stroke-width="2.5"/>
      <rect x="256" y="532" width="214" height="42" rx="8" fill="#fffdf9" fill-opacity="0.94" stroke="#64748b" stroke-width="2.5"/>
      <text x="363" y="560" fill="#334155" font-size="22" font-weight="600" text-anchor="middle">Crossed-out trial</text>
      <rect x="90" y="682" width="130" height="270" rx="16" stroke="#b91c1c" stroke-width="5"/>
      <line x1="220" y1="798" x2="246" y2="798" stroke="#b91c1c" stroke-width="3"/>
      <rect x="246" y="776" width="234" height="46" rx="9" fill="#fffdf9" fill-opacity="0.94" stroke="#b91c1c" stroke-width="3"/>
      <text x="363" y="807" fill="#991b1b" font-size="24" font-weight="700" text-anchor="middle">7+8 appears twice</text>
    </svg>
  </a>
  <figcaption>Detail of 183v, reflected for reading (local copy). The two green outlines mark the proposed readings of 3 over 5. Below the cancellation, the red outline encloses two consecutive stacks of 7 over 8.</figcaption>
</figure>

Where did `7` and two `8`s come from? They are the **sums of the row Leonardo just finished**: `3 + 4 = 7`, `3 + 5 = 8`, `3 + 5 = 8`, `3 + 6 = 9`, `3 + 7 = 10`!

That immediately reveals Leonardo’s exact recursive rule: **Take the first number in the current row and add it to each of the remaining numbers in order. Keep every sum, including duplicates. Those sums become the next row. Repeat until only one number remains.**

<p class="step-takeaway"><strong>Step 3 takeaway:</strong> Finding two consecutive stacks of <code>7</code> over <code>8</code> rules out naive all-pairs listing and locks in Leonardo’s recursive rule: each row feeds its sums directly into the next row, duplicates included.</p>

## 4. Following the rule down to `30` and `123` (and testing rival digit readings)

Applying that single rule to `3, 4, 5, 5, 6, 7` generates the entire rest of the column automatically:

| First number | Paired with remaining entries | Resulting sums (next row) |
| ---: | --- | --- |
| **3** | 4, 5, 5, 6, 7 | 7, 8, 8, 9, 10 |
| **7** | 8, 8, 9, 10 | 15, 15, 16, 17 |
| **15** | 15, 16, 17 | **30**, 31, 32 |
| **30** | 31, 32 | [61, 62] |
| **[61]** | [62] | **123** |

Brackets mark the one intermediate pair (`61` and `62`) not written explicitly on the page. Halfway down the column, Leonardo switched from mirror writing to normal left-to-right numerals, so the lower photograph needs no reflection to read.

<figure class="folio folio-portrait">
  <input id="mixend-guide" type="checkbox" checked>
  <label for="mixend-guide">Highlight 15+15, 30+31/32, and the final 123</label>
  <a class="folio-frame" href="{{ '/assets/images/leonardo/mixend.jpg' | relative_url }}">
    <img src="{{ '/assets/images/leonardo/mixend.jpg' | relative_url }}" width="940" height="1211" loading="lazy" alt="Column with 15 over 15, 16 and 17, then 30 over 31 and 32, ending in 123. A separate addition appears to the right.">
    <svg class="callout-marks" viewBox="0 0 940 1211" aria-hidden="true" fill="none">
      <rect x="304" y="218" width="106" height="156" rx="10" stroke="#b91c1c" stroke-width="4.5"/>
      <line x1="274" y1="296" x2="304" y2="296" stroke="#b91c1c" stroke-width="3"/>
      <rect x="18" y="274" width="256" height="44" rx="8" fill="#fffdf9" fill-opacity="0.94" stroke="#b91c1c" stroke-width="2.5"/>
      <text x="146" y="304" fill="#991b1b" font-size="24" font-weight="700" text-anchor="middle">15 + 15 = 30</text>
      <rect x="380" y="676" width="156" height="282" rx="10" stroke="#b91c1c" stroke-width="4.5"/>
      <line x1="342" y1="816" x2="380" y2="816" stroke="#b91c1c" stroke-width="3"/>
      <rect x="18" y="794" width="324" height="44" rx="8" fill="#fffdf9" fill-opacity="0.94" stroke="#b91c1c" stroke-width="2.5"/>
      <text x="180" y="824" fill="#991b1b" font-size="22" font-weight="700" text-anchor="middle">30+31=61, 30+32=62</text>
      <rect x="392" y="996" width="148" height="84" rx="10" stroke="#b91c1c" stroke-width="4.5"/>
      <line x1="358" y1="1038" x2="392" y2="1038" stroke="#b91c1c" stroke-width="3"/>
      <rect x="94" y="1016" width="264" height="44" rx="8" fill="#fffdf9" fill-opacity="0.94" stroke="#b91c1c" stroke-width="2.5"/>
      <text x="226" y="1046" fill="#991b1b" font-size="24" font-weight="700" text-anchor="middle">Final sum: 123</text>
      <rect x="574" y="346" width="188" height="190" rx="10" stroke="#006454" stroke-width="3.5" stroke-dasharray="10 7"/>
      <rect x="536" y="280" width="326" height="44" rx="8" fill="#fffdf9" fill-opacity="0.94" stroke="#006454" stroke-width="2.5"/>
      <text x="699" y="310" fill="#006454" font-size="22" font-weight="700" text-anchor="middle">Detached 127+128=255</text>
    </svg>
  </a>
  <figcaption>Codex Atlanticus 183v, original orientation (local copy). The column on the left runs from <code>15/15</code> through <code>30/31</code> and <code>30/32</code> down to <strong>123</strong>. The detached <code>127 + 128 = 255</code> sits immediately to the right.</figcaption>
</figure>

Look at how brutally sensitive this algorithm is to that repeated `5` higher up the page. We tested three competing readings of that messy digit:

- **Keep both fives (`3, 4, 5, 5, 6, 7`):** produces two `8`s, then two `15`s, then `15 + 15 = 30`, and ends at **123**, matching Leonardo’s ink at every step.
- **Drop the duplicate five (`3, 4, 5, 6, 7`):** the column jumps straight to `31` instead of `30` and collapses to **63**.
- **Read the second `5` as a `3` (`3, 4, 5, 3, 6, 7`):** an independent AI reader initially suggested this reading from the photograph. Running the rule produces `7, 8, 6, 9, 10`, wipes out the two `7 over 8` stacks, and ends at **119**.

Counting all operations gives `6 + 5 + 4 + 3 + 2 + 1 = 21` additions, explaining Leonardo’s exact number **21** in his opening question. (Note one modest caveat: because `61` and `62` are not written out, Leonardo could also have summed `30 + 31 + 30 + 32 = 123` in one leap at the very bottom. The decisive proof of the step-by-step rule sits higher up, where the two `7 over 8` stacks generate `15 over 15` and `30`.)

<p class="step-takeaway"><strong>Step 4 takeaway:</strong> Keeping both fives is the only reading that reproduces <code>15 + 15 = 30</code> and the final sum <strong>123</strong> in 21 operations; changing a single digit higher up breaks the entire column.</p>

## 5. The eight-mixture triangle and a blind prediction confirmed elsewhere on the sheet

Now look at the second half of Leonardo’s question: *“what will eight mixtures yield?”* Notice the change of noun from four **numbers** to eight **mixtures**. In the first table he began by forming six pairs from four numbers; in the second table he treated eight entries (`1` through `8`) as already given.

Applying the **exact same recursive rule** to `1, 2, 3, 4, 5, 6, 7, 8` builds Leonardo’s entire triangle of **27 visible pairs** across six rows:

- Row 1 pairs `1` with `2..8`, producing `3, 4, 5, 6, 7, 8, 9`.
- Row 2 pairs `3` with `4..9`, producing `7, 8, 9, 10, 11, 12`. (One messy `8` under `3` could pass for a `9`, yet reading it as `9` would force Row 3 to end in two `12`s instead of `11` and `12`.)
- The leading numbers down the left edge run **`1, 3, 7, 15, 31, 63`**, matching our original falling-bodies search!
- Row 6 ends with just two stacks: **`63` over `64`** and **`63` over `65`**.

<figure class="folio folio-portrait">
  <input id="triangle-guide" type="checkbox" checked>
  <label for="triangle-guide">Highlight the row starts and bottom stacks</label>
  <a class="folio-frame" href="{{ '/assets/images/leonardo/triangle.jpg' | relative_url }}">
    <img src="{{ '/assets/images/leonardo/triangle.jpg' | relative_url }}" width="1080" height="1440" loading="lazy" alt="Triangle beginning with seven stacks headed by 1. The bottom two stacks read 63 over 64 and 63 over 65.">
    <svg class="callout-marks" viewBox="0 0 1080 1440" aria-hidden="true" fill="none">
      <rect x="116" y="196" width="144" height="926" rx="14" stroke="#006454" stroke-width="4" stroke-dasharray="12 8"/>
      <line x1="260" y1="824" x2="554" y2="824" stroke="#006454" stroke-width="2.5" stroke-dasharray="8 6"/>
      <rect x="554" y="796" width="496" height="54" rx="10" fill="#fffdf9" fill-opacity="0.94" stroke="#006454" stroke-width="3"/>
      <text x="802" y="831" fill="#006454" font-size="26" font-weight="700" text-anchor="middle">Row starts: 1, 3, 7, 15, 31, 63</text>
      <rect x="118" y="1136" width="268" height="162" rx="14" stroke="#b91c1c" stroke-width="5"/>
      <line x1="386" y1="1216" x2="430" y2="1216" stroke="#b91c1c" stroke-width="3.5"/>
      <rect x="430" y="1186" width="604" height="60" rx="10" fill="#fffdf9" fill-opacity="0.94" stroke="#b91c1c" stroke-width="3"/>
      <text x="732" y="1225" fill="#991b1b" font-size="27" font-weight="700" text-anchor="middle">63+64 = 127, 63+65 = 128 → predicts 255</text>
      <rect x="128" y="1322" width="186" height="58" rx="10" stroke="#64748b" stroke-width="3.5" stroke-dasharray="9 6"/>
      <rect x="334" y="1328" width="234" height="46" rx="8" fill="#fffdf9" fill-opacity="0.94" stroke="#64748b" stroke-width="2.5"/>
      <text x="451" y="1359" fill="#334155" font-size="23" font-weight="600" text-anchor="middle">Faint “225”</text>
    </svg>
  </a>
  <figcaption>The second table on 183v, reflected for reading (local copy). The first entries of its six rows run 1, 3, 7, 15, 31, and 63, ending in <code>63/64</code> and <code>63/65</code>.</figcaption>
</figure>

To test whether the rule makes a genuine prediction rather than fitting numbers in hindsight, we ran a blind check. We gave an AI reader only photographs of the triangle, without our solution or any printed transcription. The reader deduced the exact same rule and noticed that the triangle stopped one step short. Adding the last two stacks (`63 + 64` and `63 + 65`) predicted that the missing final step had to stack **`127` above `128`** to produce **`255`**.

Then we pointed the reader over to the area beside `123` and turned off the mirror reflection. Sitting there in Leonardo’s normal left-to-right writing was the exact predicted calculation, with `127` above `128` in order and **`255`** below the line.

<figure class="folio folio-portrait">
  <input id="addition-guide" type="checkbox" checked>
  <label for="addition-guide">Highlight the predicted 127 + 128 = 255 match</label>
  <a class="folio-frame" href="{{ '/assets/images/leonardo/addition.jpg' | relative_url }}">
    <img src="{{ '/assets/images/leonardo/addition.jpg' | relative_url }}" width="1090" height="968" loading="lazy" alt="A separate column in ordinary writing with 127 above 128, a horizontal rule and the sum 255.">
    <svg class="callout-marks" viewBox="0 0 1090 968" aria-hidden="true" fill="none">
      <rect x="340" y="214" width="388" height="108" rx="12" stroke="#b91c1c" stroke-width="5"/>
      <line x1="312" y1="268" x2="340" y2="268" stroke="#b91c1c" stroke-width="3.5"/>
      <rect x="28" y="242" width="284" height="52" rx="9" fill="#fffdf9" fill-opacity="0.94" stroke="#b91c1c" stroke-width="3"/>
      <text x="170" y="277" fill="#991b1b" font-size="28" font-weight="700" text-anchor="middle">127 (= 63 + 64)</text>
      <rect x="340" y="348" width="432" height="136" rx="12" stroke="#b91c1c" stroke-width="5"/>
      <line x1="312" y1="416" x2="340" y2="416" stroke="#b91c1c" stroke-width="3.5"/>
      <rect x="28" y="390" width="284" height="52" rx="9" fill="#fffdf9" fill-opacity="0.94" stroke="#b91c1c" stroke-width="3"/>
      <text x="170" y="425" fill="#991b1b" font-size="28" font-weight="700" text-anchor="middle">128 (= 63 + 65)</text>
      <rect x="340" y="566" width="452" height="164" rx="12" stroke="#b91c1c" stroke-width="5"/>
      <line x1="312" y1="648" x2="340" y2="648" stroke="#b91c1c" stroke-width="3.5"/>
      <rect x="28" y="622" width="284" height="52" rx="9" fill="#fffdf9" fill-opacity="0.94" stroke="#b91c1c" stroke-width="3"/>
      <text x="170" y="657" fill="#991b1b" font-size="28" font-weight="700" text-anchor="middle">255 (exact match)</text>
    </svg>
  </a>
  <figcaption>Detail of 183v in original orientation (local copy). Both addends and their order agree with the foot of the eight-entry triangle, completing **28 operations** (27 visible pairs plus this final step).</figcaption>
</figure>

(One faint mark below the triangle, [visible here]({{ '/assets/images/leonardo/sources/atlanticus-183v-faint-225.jpg' | relative_url }}), has also been read as `225`, and Piumati’s [two transcriptions on page 113](https://bibdig.museogalileo.it/tecanew/opera?bid=395631_1&seq=133) disagreed over the separate sum. Our reconstruction leaves that faint `225` unexplained, while the crisp `127 + 128 = 255` matches the triangle’s two final stacks in exact order.)

<p class="step-takeaway"><strong>Step 5 takeaway:</strong> The exact same rule generates all 27 pairs of the eight-entry triangle and blindly predicts the detached <code>127 + 128 = 255</code> addition waiting on another part of the page.</p>

## 6. What keeping both fives means (and checking Marinoni’s 1968 article)

Why would anyone bother preserving two identical `5`s? Picture four jars labeled A, B, C, and D, assigned scores 1 through 4. One spoonful of A plus one of D gives a completely different recipe from one spoonful of B plus one of C, even though both recipes score `5`. If you threw away the duplicate `5`, you would lose a real mixture.

Run that exact jar test through all 21 operations of Leonardo’s rule: every single one of the **21 mixtures is a unique recipe**, even though they produce only **17 distinct numeric scores**, finishing at a final blend of 28 parts A, 19 parts B, 11 parts C, and 6 parts D (whose weighted score is `28×1 + 19×2 + 11×3 + 6×4 = 123`).

<details class="reading-test" markdown="1">
<summary>Verify all three digit readings and the four-jar recipe count in Python</summary>

[Download the pair-by-pair reconstruction (CSV)]({{ '/assets/data/leonardo/mixtures.csv' | relative_url }}). It separates all 47 positions in the two tables from the inferred pair and the detached addition, with disputed digits flagged.

```python
from itertools import combinations

def reduce_list(values):
    while len(values) > 1:
        first, *rest = values
        values = [first + value for value in rest]
        print(values)
    return values[0]

six = [a + b for a, b in combinations(range(1, 5), 2)]
assert reduce_list(six) == 123
assert reduce_list([3, 4, 5, 6, 7]) == 63
assert reduce_list([3, 4, 5, 3, 6, 7]) == 119
assert reduce_list(list(range(1, 9))) == 255

def mix(a, b):
    return tuple(x + y for x, y in zip(a, b))

jars = [(1,0,0,0), (0,1,0,0), (0,0,1,0), (0,0,0,1)]
row = [mix(a, b) for a, b in combinations(jars, 2)]
recipes = row.copy()
while len(row) > 1:
    row = [mix(row[0], other) for other in row[1:]]
    recipes.extend(row)
assert row == [(28, 19, 11, 6)]
assert len(recipes) == len(set(recipes)) == 21
scores = [sum(i*n for i, n in enumerate(r, 1)) for r in recipes]
assert len(set(scores)) == 17 and scores[-1] == 123
```

</details>

To check whether earlier mathematicians or historians had already explained these tables, we checked three key sources:

- **Johann Heinrich Lambert (1772):** In [sections 16–17 of his *Farbenpyramide*](https://www.kuttaka.org/~JHL/L1772b.pdf#page=19), Lambert also got `255` when counting equal-share combinations of eight colors. His formula (`2^n - 1`) gives **15** for four colors, not Leonardo’s **21**, and makes no reference to folio 183v. (See also [Andrea Bernardoni, 2011, p. 93](https://www.academia.edu/7367817/).)
- **Augusto Marinoni (1982):** We read the [arithmetic chapter of *La matematica di Leonardo da Vinci* (1982), pp. 11–18](https://bibdig.museogalileo.it/tecanew/opera?bid=326955&seq=13) and searched the rest of the book and its illustrations. Folio 183v’s procedure does not appear there.
- **Augusto Marinoni (1968):** Museo Galileo supplied a complete scan of Marinoni’s 16-page paper [“L’aritmetica di Leonardo,” *Periodico di matematiche* 46 (1968), pp. 543–558](https://opac.museogalileo.it/imss/resource?uri=1058725). We read all 16 pages, including diagrams and footnotes. Marinoni does not discuss folio 183v or either table. Notably, on page 557 he warns that reconstructing a mathematical procedure from a final result alone is unreliable, which is precisely why our case rests on all **47 intermediate pairs and their repetitions**, not merely on `123` or `255`.

<p class="step-takeaway"><strong>Step 6 takeaway:</strong> Keeping duplicate sums makes clear combinatorial sense (all 21 operations yield distinct recipes), and checking Marinoni’s 1968, 1975, and 1982 studies confirms none of them explained how Leonardo built either table.</p>

## An executable algorithm hiding in plain sight

Put both tables back together and folio 183v stops looking like cryptic scratch arithmetic.

One simple recursive rule accounts for the entire sheet. Start with a row of values, add the first entry to each of the others in order, keep every resulting sum including duplicates, and feed that new row straight into the next round. That rule explains all 47 handwritten pairs across two separate tables, accounts for Leonardo’s exact count of 21 operations, forces two consecutive stacks of `7 over 8` that generate `15 + 15 = 30` and `123`, resolves disputed handwriting digits higher up the column, and predicts `127 + 128 = 255` in exact order on another part of the page.

Our reconstruction stays honest about what the ink does not tell us. The jars are a modern illustration: Leonardo named no physical substances on 183v, and elsewhere (such as [Arundel 194v](https://www.leonardodigitale.com/sfoglia/codice-arundel/0194-v/)) he even used *mistione* for combinations of geometric angles. The faint `225` beneath the triangle remains unexplained, and absolute scholarly priority across every undigitized print study remains open.

Even so, what survives on the sheet is extraordinary. Five centuries before anyone wrote recursive loops in code, Leonardo da Vinci designed a clean iterative procedure on a Milan manuscript leaf, respected duplicate values so no distinct combination was lost, and carried the arithmetic out by hand to `123` and `255`. Today, anyone reading this page can run his exact 1508 algorithm in ten lines of Python and watch his numbers reappear digit for digit.
