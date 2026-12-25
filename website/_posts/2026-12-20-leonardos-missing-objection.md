---
title: "The missing warning in Leonardo’s experiment with falling bodies"
date: 2026-12-20 12:20:00 +0000
description: "A historian called Leonardo’s pellet-catching device a whim; an engineer called it genius. Both relied on an edited book that stopped three lines before Leonardo’s own verdict: “The tube is no good.”"
topics: [History, Physics]
tags: [Leonardo, experiments]
thumbnail: /assets/images/leonardo/boards.jpg
image:
  path: /assets/images/leonardo/og-missing-objection.jpg
  width: 1200
  height: 630
  alt: "The missing warning in Leonardo’s experiment with falling bodies: Codex Atlanticus f. 407v hinged boards and omitted warning."
---

How do you freeze a falling stream of objects in midair without a camera? Around 1500, Leonardo da Vinci designed a mechanical snapshot. Let tiny lead pellets fall from a vertical tube between two upright wooden boards hinged like the covers of a book, with soft wet earth spread across one board. At the exact instant the first pellet passes halfway down, release a counterweight to snap the boards shut, then open them back up and measure the row of dents pressed into the clay.

Nearly a century apart, two prominent scholars judged that design and reached opposite verdicts:

- In 1895, the historian of science Raffaello Caverni dismissed the apparatus as [“more whim than ingenuity”](https://archive.org/download/storiadelmetodo04cavegoog/storiadelmetodo04cavegoog.pdf#page=78), arguing that running the trial would only have exposed how wrong Leonardo was about gravity.
- In 1986, the hydraulic engineer Enzo Levi praised the exact same apparatus as [“undoubtedly ingenious”](https://aplicaciones.iingen.unam.mx/ConsultasSPII/Media/D-24-2.pdf#page=605), worrying only that the pellets might lack enough vertical distance to accelerate cleanly.

We traced both men’s references back to the exact same two pages (pages 363 and 364) of Francesco Cardinali’s 1820s printed edition of *Del moto e misura dell’acqua* (“On the Motion and Measurement of Water”), a posthumous compilation of Leonardo’s notes. Then we turned to [Leonardo’s original manuscript sheet in Milan, Codex Atlanticus folio 407v]({{ '/assets/images/leonardo/sources/atlanticus-407v-eleo.jpg' | relative_url }}) ([e-Leo transcription](https://www.leonardodigitale.com/sfoglia/codice-atlantico/0407-v/)). Just a few lines below his instructions sat a **third verdict**, written by Leonardo himself:

> *La cerbottana non è bona.*
>
> The tube is no good.

**Both scholars judged Leonardo’s experiment from an edition that left out Leonardo’s own reason for distrusting it.**

Three cumulative edits buried Leonardo’s warning across four centuries of copying:

1. **A 1643 manuscript compilation stopped one paragraph too early.** When Dominican friar Luigi Maria Arconati assembled Leonardo’s treatise on water in 1643, his chapter ended right after a follow-up note on millet grain, dropping Leonardo’s objection to the release tube.
2. **An 1820s printed edition dropped a second critical instruction.** The 1826 and 1828 printings cited by Caverni and Levi omitted not only Leonardo’s objection, but also his signal for *when* to release the counterweight.
3. **Three vanished words on the companion page changed a cautious question into a fixed rule.** Cutting *e qualche cosa* (“and something”) turned Leonardo’s open inquiry into a neat textbook claim.

**Tracing these missing lines matters because they invert how we judge Leonardo as an experimental scientist.** Without his warning, critics could paint him as a dreamer who overlooked basic experimental flaws, while admirers applauded a clever gadget without seeing that Leonardo had already found a fundamental flaw in its release mechanism. By following the text backward from the 1820s printings through the 1643 Vatican and Reggio Emilia manuscripts to Leonardo’s own ink in Milan, **we mapped exactly where Leonardo’s warning disappeared and how small editorial cuts reshaped four centuries of debate.**

Here is how the textual detective trail unfolds, step by step.

## 1. The working sheet in Milan: why Leonardo built the hinged boards

Leonardo designed this trap to settle a real theoretical problem. Watch a thin stream of water falling from a spout: it narrows on the way down because faster water stretches out. Lead pellets released one after another let you see daylight between each piece of the stream.

As historian [Carlo Pedretti established](https://teche.museogalileo.it/LeoService/Servizio/Leo/Foglio?num=ATL.0813.1), folios 398 and 407 of the Codex Atlanticus were originally two halves of a single large sheet. On 398r, Leonardo plotted [two competing laws for how the gaps between falling bodies grow]({% post_url 2026-12-20-leonardos-falling-pellets %}): an arithmetic rule (`1, 2, 3, 4, 5...`) and a geometric doubling rule (`1, 2, 4, 8, 16...`). On 407v, he tried to invent an apparatus to measure those gaps in real life.

Imagine opening the hinged boards and finding four crisp pellet dents in a row, giving three consecutive gaps. Under one rule on Leonardo’s sheet, three successive gaps measure `3, 4, 5` units (steady increase). Under the other, they measure `4, 8, 16` (doubling). You could tell those two laws apart immediately, even without knowing how far the top pellet had fallen.

Look at the entire upper half of folio 407v below (reflected horizontally so Leonardo’s mirror writing reads left to right). All five blocks sit together beside the tall sketch of the boards in the left margin, yet the printed water treatise cuts off right after the second block.

<figure class="folio">
  <input id="boards-guide" type="checkbox" checked>
  <label for="boards-guide">Map the five paragraphs on folio 407v</label>
  <a class="folio-frame" href="{{ '/assets/images/leonardo/boards.jpg' | relative_url }}">
    <img src="{{ '/assets/images/leonardo/boards.jpg' | relative_url }}" width="1000" height="845" loading="lazy" alt="A tall narrow apparatus in the left margin with a tube above two hinged boards. Five blocks of mirror writing appear alongside it.">
    <svg class="callout-marks" viewBox="0 0 1000 845" aria-hidden="true" fill="none">
      <rect x="20" y="186" width="144" height="560" rx="10" stroke="#006454" stroke-width="3.5"/>
      <rect x="184" y="28" width="786" height="328" rx="10" stroke="#64748b" stroke-width="2.5" stroke-dasharray="10 6"/>
      <rect x="184" y="366" width="772" height="92" rx="10" stroke="#64748b" stroke-width="2.5" stroke-dasharray="10 6"/>
      <rect x="448" y="422" width="388" height="36" rx="8" fill="#fffdf9" fill-opacity="0.94" stroke="#64748b" stroke-width="2"/>
      <text x="642" y="447" fill="#334155" font-size="19" font-weight="600" text-anchor="middle">1643 treatise stops right here ↑</text>
      <rect x="204" y="566" width="650" height="114" rx="10" stroke="#b91c1c" stroke-width="4.5"/>
      <line x1="646" y1="566" x2="646" y2="558" stroke="#b91c1c" stroke-width="3"/>
      <rect x="438" y="522" width="416" height="36" rx="8" fill="#fffdf9" fill-opacity="0.94" stroke="#b91c1c" stroke-width="2.5"/>
      <text x="646" y="547" fill="#991b1b" font-size="19" font-weight="700" text-anchor="middle">Missing warning: “The tube is no good”</text>
      <rect x="196" y="694" width="656" height="110" rx="10" stroke="#006454" stroke-width="3" stroke-dasharray="10 6"/>
      <rect x="196" y="806" width="340" height="34" rx="8" fill="#fffdf9" fill-opacity="0.94" stroke="#006454" stroke-width="2"/>
      <text x="366" y="830" fill="#006454" font-size="18" font-weight="700" text-anchor="middle">Reuses boards for 2:1 weight test</text>
    </svg>
  </a>
  <figcaption>Leonardo da Vinci, Biblioteca Ambrosiana, Codex Atlanticus f. 407v (formerly 151v-a), reflected for reading (local copy; <a href="{{ '/assets/images/leonardo/sources/atlanticus-407v-eleo.jpg' | relative_url }}">full sheet in original orientation</a>). The hinged-board device sits in the left margin; the red box marks the objection omitted from print.</figcaption>
</figure>

<p class="step-takeaway"><strong>Step 1 takeaway:</strong> Folio 407v is the experimental twin to Leonardo’s 398r falling-bodies diagram, and its fourth paragraph contains a direct warning that vanished when editors stopped at paragraph two.</p>

## 2. What goes wrong inside the tube (and what Leonardo kept)

Before circling back to the pellet tube, Leonardo jotted down two quick alternatives on the sheet: letting millet grain pour from a hopper and weighing the trapped grain section by section (*di braccio in braccio*, one Florentine arm-length at a time), and considering molten material (which he rejected because the leading front would cool and solidify while the rest stayed liquid).

Then, in the fourth paragraph, Leonardo caught a fatal flaw in his own pellet tube (*cerbottana*).

<figure class="folio">
  <input id="warning-guide" type="checkbox" checked>
  <label for="warning-guide">Highlight Leonardo’s exact objection</label>
  <a class="folio-frame" href="{{ '/assets/images/leonardo/warning.jpg' | relative_url }}">
    <img src="{{ '/assets/images/leonardo/warning.jpg' | relative_url }}" width="1250" height="247" loading="lazy" alt="Three lines beginning Se volli fare questa prova. The words la cerbottana non è bona occur on the first line.">
    <svg class="callout-marks" viewBox="0 0 1250 247" aria-hidden="true" fill="none">
      <rect x="530" y="34" width="424" height="72" rx="10" stroke="#b91c1c" stroke-width="4.5"/>
      <line x1="954" y1="54" x2="974" y2="54" stroke="#b91c1c" stroke-width="3"/>
      <rect x="974" y="16" width="262" height="44" rx="8" fill="#fffdf9" fill-opacity="0.94" stroke="#b91c1c" stroke-width="2.5"/>
      <text x="1105" y="46" fill="#991b1b" font-size="22" font-weight="700" text-anchor="middle">“The tube is no good”</text>
      <rect x="734" y="168" width="234" height="64" rx="10" stroke="#b91c1c" stroke-width="4"/>
      <line x1="734" y1="216" x2="540" y2="216" stroke="#b91c1c" stroke-width="3"/>
      <rect x="52" y="196" width="488" height="42" rx="8" fill="#fffdf9" fill-opacity="0.94" stroke="#b91c1c" stroke-width="2.5"/>
      <text x="296" y="224" fill="#991b1b" font-size="21" font-weight="700" text-anchor="middle">Top pellet starts higher → enters “faster”</text>
    </svg>
  </a>
  <figcaption>Close-up of the fourth paragraph on 407v, reflected for reading (local copy; see <a href="https://bibdig.museogalileo.it/tecanew/opera?bid=395631_1&amp;seq=493">Giovanni Piumati’s 1894 transcription, p. 473</a>). Leonardo writes that the last pellet in the tube falls from a greater height and therefore moves faster.</figcaption>
</figure>

Picture the bottom mouth of the vertical tube as a starting line. When you pull the stopper, the bottom pellet starts from rest right at the line. The top pellet, however, has to fall almost the entire length of the tube before reaching that same mouth. By the time the last pellet enters the boards, it already has a running start.

Even if the boards snapped shut instantaneously and the room were infinitely tall, every gap pressed into the clay would mix two separate motions together: the fall inside the tube and the fall between the boards. (We can also ask whether the pellets would even exit at equal time beats; Leonardo’s own sharp objection targeted their **unequal starting heights**.)

Crucially, Leonardo did **not** give up on the hinged boards. In the very next paragraph, he kept the closing-board trap for a cleaner test: drop two bodies side by side, one twice as heavy as the other, and snap the boards shut to check whether the lighter one had fallen only half as far when the heavier one hit the ground. No experimental result survives on the page.

<p class="step-takeaway"><strong>Step 2 takeaway:</strong> Leonardo diagnosed a fatal systematic error in his own release tube (unequal starting heights giving trailing pellets a running start), rejected the tube, and immediately repurposed the hinged boards for a cleaner weight-drop test.</p>

## 3. Following the missing lines back 183 years to the Vatican

To find out *who* dropped Leonardo’s warning, we walked backwards through every edition cited in the debate:

- Caverni (1895) cited [Cardinali’s 1828 Bologna printing](https://archive.org/download/delmotoemisurad00leongoog/delmotoemisurad00leongoog.pdf#page=104).
- Levi (1986, [notes 91–92](https://aplicaciones.iingen.unam.mx/ConsultasSPII/Media/D-24-2.pdf#page=654) and [bibliography item 4](https://aplicaciones.iingen.unam.mx/ConsultasSPII/Media/D-24-2.pdf#page=656)) cited [Cardinali’s 1826 printing](https://archive.org/download/bub_gb_ZgRS0zh3IbsC/bub_gb_ZgRS0zh3IbsC.pdf#page=379). Both give the identical text on pages 363–364, and both stop right after the millet grain.
- Going back another 183 years to the source manuscript in the Vatican Library, [*Barberiniano latino* 4332 (dated 1643)](https://digi.vatlib.it/view/MSS_Barb.lat.4332/0325), compiled by Fra Luigi Maria Arconati: in [Book V, chapter 24, ff. 69v–70r](https://digi.vatlib.it/view/MSS_Barb.lat.4332/0151), the chapter ends right at the millet and jumps immediately to Chapter 25.

<figure class="folio folio-portrait">
  <input id="printed-guide" type="checkbox" checked>
  <label for="printed-guide">Highlight where the 1643 treatise cuts off Leonardo’s warning</label>
  <a class="folio-frame" href="{{ '/assets/images/leonardo/printed.jpg' | relative_url }}">
    <img src="{{ '/assets/images/leonardo/printed.jpg' | relative_url }}" width="960" height="1552" loading="lazy" alt="Page 188 shows a drawing of two boards with pellets between them. The instructions end above the heading Capitolo 25.">
    <svg class="callout-marks" viewBox="0 0 960 1552" aria-hidden="true" fill="none">
      <rect x="216" y="190" width="194" height="638" rx="10" stroke="#006454" stroke-width="3.5"/>
      <rect x="414" y="486" width="516" height="86" rx="8" stroke="#64748b" stroke-width="3" stroke-dasharray="9 6"/>
      <rect x="14" y="488" width="194" height="72" rx="8" fill="#fffdf9" fill-opacity="0.94" stroke="#64748b" stroke-width="2"/>
      <text x="111" y="520" fill="#334155" font-size="19" font-weight="600" text-anchor="middle">Kept in 1643,</text>
      <text x="111" y="546" fill="#334155" font-size="19" font-weight="600" text-anchor="middle">dropped by 1826</text>
      <line x1="414" y1="830" x2="932" y2="830" stroke="#b91c1c" stroke-width="4.5" stroke-dasharray="12 7"/>
      <rect x="22" y="838" width="388" height="74" rx="8" fill="#fffdf9" fill-opacity="0.94" stroke="#b91c1c" stroke-width="2.5"/>
      <text x="216" y="870" fill="#991b1b" font-size="21" font-weight="700" text-anchor="middle">Warning cut here!</text>
      <text x="216" y="898" fill="#991b1b" font-size="20" font-weight="700" text-anchor="middle">Jumps straight to Ch. 25</text>
      <rect x="364" y="1028" width="212" height="36" rx="8" stroke="#006454" stroke-width="3.5"/>
      <rect x="206" y="1352" width="558" height="46" rx="8" fill="#fffdf9" fill-opacity="0.94" stroke="#006454" stroke-width="2.5"/>
      <text x="485" y="1383" fill="#006454" font-size="22" font-weight="700" text-anchor="middle">Ch. 25 cites Ch. 23 three times as proven</text>
    </svg>
  </a>
  <figcaption><a href="https://commons.wikimedia.org/wiki/File:Del_moto_e_misura_dell%27acqua,_1923_-_BEIC_IE4646002.djvu">Carusi and Favaro’s 1923 edition</a> of the 1643 Vatican manuscript, p. 188 (local copy). The millet paragraph ends right above the Chapter 25 heading, omitting both Leonardo’s objection to the tube and his follow-up weight test.</figcaption>
</figure>

Putting all four witnesses side by side also exposed a **second** editorial loss. The 1643 Vatican manuscript (and a second copy in Reggio Emilia) still tells the experimenter *when* to drop the counterweight (“when you see the first pellet halfway down the earth-covered board”). Cardinali’s 1826 and 1828 printings drop that line too, likely an eyeskip between two occurrences of *asse interrata* (“earth-covered board”).

| Witness | Signal to snap boards shut | Leonardo’s objection to the tube |
| --- | --- | --- |
| **Leonardo, folio 407v** | First pellet halfway down | **Present** (unequal starting heights) |
| **Vatican manuscript (1643)** | First pellet halfway down | **Absent** |
| **[Reggio Emilia manuscript, ch. 20](https://fedora.netribe.it/fedora/objects/Mss-Regg-A35-3:510/datastreams/MAIN/content)** | First pellet halfway down | **Absent** |
| **Cardinali printings (1826, 1828)** | **Absent** | **Absent** |

<p class="step-takeaway"><strong>Step 3 takeaway:</strong> Comparing four witnesses reveals two layers of loss: the 1643 compilation cut Leonardo’s objection to the tube, and the 1820s printings cited by Caverni and Levi also dropped the trigger signal for closing the boards.</p>

## 4. Three vanished words that turned a doubt into a textbook rule

Turning back a single page in the 1643 treatise showed an even subtler shift. In [Chapter 23 (Vatican f. 69v)](https://digi.vatlib.it/view/MSS_Barb.lat.4332/0150), immediately before the hinged-board instructions, the text opens by calling the claim that falling water gains speed and weight *certissima in filosofia* (“quite certain in natural philosophy”), then introduces 25 lead pellets in a vertical tube.

Compare the wording for the second interval (*bc*) in the 1643 treatise against Leonardo’s own ink on [folio 398r]({{ '/assets/images/leonardo/sources/atlanticus-398r-text.jpg' | relative_url }}):

<figure class="folio folio-portrait">
  <input id="water-guide" type="checkbox" checked>
  <label for="water-guide">Highlight the trimmed prediction in Chapter 23</label>
  <a class="folio-frame" href="{{ '/assets/images/leonardo/water.jpg' | relative_url }}">
    <img src="{{ '/assets/images/leonardo/water.jpg' | relative_url }}" width="960" height="1502" loading="lazy" alt="Page 187. A tube marked a stands above seven pellets labelled b through h. The text mentions the gaps AB, BC and CD.">
    <svg class="callout-marks" viewBox="0 0 960 1502" aria-hidden="true" fill="none">
      <rect x="192" y="554" width="286" height="30" rx="7" stroke="#64748b" stroke-width="3" stroke-dasharray="8 5"/>
      <rect x="64" y="784" width="484" height="32" rx="7" stroke="#b91c1c" stroke-width="4"/>
      <line x1="64" y1="800" x2="42" y2="800" stroke="#b91c1c" stroke-width="3"/>
      <line x1="42" y1="800" x2="42" y2="961" stroke="#b91c1c" stroke-width="3"/>
      <line x1="42" y1="961" x2="64" y2="961" stroke="#b91c1c" stroke-width="3"/>
      <rect x="64" y="938" width="600" height="46" rx="8" fill="#fffdf9" fill-opacity="0.94" stroke="#b91c1c" stroke-width="2.5"/>
      <text x="364" y="969" fill="#991b1b" font-size="22" font-weight="700" text-anchor="middle">3 words dropped here (“e qualche cosa”)</text>
    </svg>
  </a>
  <figcaption>Carusi and Favaro, 1923, p. 187 (local copy). Chapter 23 removes Leonardo’s hedge and drops the two competing number columns beside the margin diagram, right before Chapter 24 begins at bottom.</figcaption>
</figure>

<figure class="folio folio-portrait">
  <input id="orig-398r-text-guide" type="checkbox" checked>
  <label for="orig-398r-text-guide">Highlight “e qualche cosa più” in Leonardo’s own ink</label>
  <a class="folio-frame" href="{{ '/assets/images/leonardo/sources/atlanticus-398r-text.jpg' | relative_url }}">
    <img src="{{ '/assets/images/leonardo/sources/atlanticus-398r-text.jpg' | relative_url }}" width="1200" height="1020" loading="lazy" alt="Close-up of Codex Atlanticus folio 398r reflected for reading, showing Leonardo’s handwritten phrase un grado di moto e qualche cosa più.">
    <svg class="callout-marks" viewBox="0 0 1200 1020" aria-hidden="true" fill="none">
      <rect x="668" y="528" width="398" height="78" rx="10" stroke="#b91c1c" stroke-width="5"/>
      <line x1="866" y1="528" x2="866" y2="454" stroke="#b91c1c" stroke-width="3.5"/>
      <rect x="522" y="392" width="644" height="62" rx="10" fill="#fffdf9" fill-opacity="0.94" stroke="#b91c1c" stroke-width="3"/>
      <text x="844" y="432" fill="#991b1b" font-size="29" font-weight="700" text-anchor="middle">“e qualche cosa più” (and something more)</text>
    </svg>
  </a>
  <figcaption>Leonardo’s original text on Codex Atlanticus f. 398r, reflected for reading (local copy via Museo Galileo). The three words circled in red disappeared when the 1643 treatise copied this passage into Chapter 23.</figcaption>
</figure>

| Source | Italian wording for interval *bc* | English |
| --- | --- | --- |
| **Leonardo, folio 398r** | *un grado di moto **e qualche cosa** più* | One unit of motion **and something** more |
| **Vatican treatise, ch. 23** | *un grado di moto più* | One unit of motion more |

Cut those three words, drop the two rival number columns from the margin drawing, and the whole argument hardens. Next, Chapter 25 appeals back to Chapter 23 **three separate times** to settle the fall. On [the reverse of Leonardo’s sheet (398v)](https://www.leonardodigitale.com/sfoglia/codice-atlantico/0398-v/), Leonardo was arguing against an imaginary opponent, reminding them of a premise *tu accettasti per vera* (“you accepted as true”). In the [Vatican copy (f. 71r)](https://digi.vatlib.it/view/MSS_Barb.lat.4332/0153), that dialectical concession turns into a premise accepted as true in natural philosophy.

Checking the independent Reggio Emilia manuscript ([Biblioteca Panizzi, A 35/3, ff. 172v–173r](https://fedora.netribe.it/fedora/objects/Mss-Regg-A35-3:510/datastreams/MAIN/content) and [following leaf](https://fedora.netribe.it/fedora/objects/Mss-Regg-A35-3:511/datastreams/MAIN/content)) confirmed those cross-references were actively maintained: when chapters 23–25 were renumbered 19–21, all three citations were carefully updated to chapter 19 (*Dico per la 19*).

<p class="step-takeaway"><strong>Step 4 takeaway:</strong> Cutting three hedging words on 398r and re-linking Chapters 23–25 turned an open-ended exploration into a tidy chain of claim, test, and proof, with Leonardo’s own doubt cleanly removed from the middle.</p>

## 5. Was the cut deliberate censorship, and what did earlier scholars catch?

Before accusing the 1643 compilers of hiding Leonardo’s doubts on purpose, we checked the physical layout of [the full folio 407v]({{ '/assets/images/leonardo/sources/atlanticus-407v-eleo.jpg' | relative_url }}) and the rest of the Vatican treatise.

The evidence argues against a conspiracy. On folio 407v, Leonardo drew a long horizontal pen stroke right underneath the millet paragraph, followed by a digression on molten metal. An editor hunting specifically for passages about falling water could easily stop at that horizontal line and never transcribe the lower paragraphs (which also explains why the reused-boards weight test disappeared too). Moreover, Leonardo himself used the firmer wording in [Paris Manuscript M, 43r](https://www.leonardodigitale.com/sfoglia/manoscritto-m-dell-institut-de-france/0043-r/), and the Vatican treatise actually preserves both [a discussion of geometric growth in the very next chapter](https://digi.vatlib.it/view/MSS_Barb.lat.4332/0153) and [an objection to a different millet experiment in Book VIII](https://digi.vatlib.it/view/MSS_Barb.lat.4332/0232).

Earlier scholars had noticed pieces of this trail without connecting them to the Caverni–Levi clash:

- [Carusi and Favaro (1923)](https://it.wikisource.org/wiki/Del_moto_e_misura_dell%27acqua/Prefazione) analyzed how the 1643 treatise was assembled.
- In 1964, [Nando de Toni (p. 203)](https://bibdig.museogalileo.it/tecanew/opera?bid=337232_20&seq=213) matched chapters 24–26 to Leonardo’s Milan leaves (crediting Filippo Arredi) and marked chapters 23 and 25 with the understated footnote [*con leggere varianti*](https://bibdig.museogalileo.it/tecanew/opera?bid=337232_20&seq=217) (“with slight variations”).
- [Enzo Macagno](https://iro.uiowa.edu/view/delivery/01IOWA_INST/12811186640002771/13811798590002771#page=109) noted Leonardo’s reservations when studying the original Milan leaf directly.

Yet because Caverni (1895) and Levi (1986, [p. 1008](https://aplicaciones.iingen.unam.mx/ConsultasSPII/Media/D-24-2.pdf#page=604)) both cited Cardinali’s 1820s pages instead of folio 407v, those “slight variations” quietly steered a century of debate over whether Leonardo anticipated Galileo or chased a whim.

<p class="step-takeaway"><strong>Step 5 takeaway:</strong> The 1643 cut looks like a natural stopping point at a horizontal pen line rather than censorship, yet that accidental omission skewed a hundred years of commentary on Leonardo’s experimental skill.</p>

## Judging Leonardo from his own ink, not his editors’

Restore those three missing lines and Leonardo’s character as a scientist comes into sharp focus.

On folio 407v, Leonardo did not simply invent a dramatic mechanical trap and fall in love with it. He imagined the hinged boards snapping shut on a row of falling lead pellets, mentally checked every link in the chain, and spotted an error buried in the one stretch of the fall the boards could never even record: the length of the release tube itself. Rather than glossing over unequal starting heights, he wrote *la cerbottana non è bona* (“the tube is no good”), threw out the pellet feeder, and immediately salvaged the closing boards for a cleaner gravity comparison.

We should stay fair to both the 1643 compilers and the modern critics. Nothing suggests Fra Arconati set out to censor Leonardo’s skepticism, and we cannot know everything Caverni or Levi read beyond the Cardinali pages they cited.

Still, the lesson of folio 407v is unmistakable. For four hundred years, readers argued over whether Leonardo’s pellet-catching device was reckless whimsy or premature genius while reading an edited text that cut off right before he critiqued it himself. Going straight back to his own ink restores what actually made Leonardo formidable in science: his instinct to stress-test and break his own cleverest ideas before anyone else could.
