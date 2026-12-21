---
title: "Leonardo’s arithmetic of mixtures, c. 1508"
date: 2026-12-20 12:30:00 +0000
summary: "A reconstruction of two tables in the Codex Atlanticus suggests that Leonardo used the sums from each row to form the next. It accounts for the figure 21 in his question and the 123 at the foot of his column."
tags: [Leonardo, mathematics]
image: /assets/images/leonardo/fives.jpg
---

About 1508, on a sheet now in the Biblioteca Ambrosiana in Milan, Leonardo da Vinci wrote a question beside two arrangements of figures.

> *Se di 4 numeri si fa 21 mistione, che si farà di 8 mistioni?*
>
> If four numbers yield 21 mixtures, what will eight mixtures yield?

The question survives on [folio 183v of the Codex Atlanticus](https://www.leonardodigitale.com/sfoglia/codice-atlantico/0183-v/). Leonardo named no substances. He began with the numbers 1, 2, 3 and 4 and set down the six ways of taking them in pairs. In his [1975 commentary](https://teche.museogalileo.it/LeoService/Servizio/Leo/Foglio?num=ATL.0366.1), Augusto Marinoni identified those pairs and added, *“Gli sviluppi successivi non sono così chiari.”* The subsequent steps are less clear.

I propose that Leonardo added the numbers in each pair, then formed new pairs from the sums. Two pairs with the same sum retained separate places in the calculation. This reading accounts for the sequence of figures down to 123 and suggests how Leonardo arrived at his count of twenty-one mixtures.

<figure>
  <a href="https://teche.museogalileo.it/iiif/2/Codici__ATLH__z__ATL.0366.1.jpg/1000,795,780,370/1560,/!0/default.jpg"><img src="{{ '/assets/images/leonardo/pairs.jpg' | relative_url }}" width="1560" height="740" loading="lazy" alt="The numbers 1 through 4 above six pairings in two arrangements, side by side and stacked."></a>
  <figcaption>Leonardo da Vinci, <a href="https://teche.museogalileo.it/leonardo/foglio/index.html?lang=en&amp;num=ATL.0366.1">Codex Atlanticus 183v</a>, formerly 65v-a. The two arrangements of the six pairs. The cross-shaped numeral is a 4. Hoepli facsimile via Museo Galileo, reflected for reading.</figcaption>
</figure>

## The six original pairs

Leonardo wrote the pairs twice, once side by side and once with one number above the other. I have followed the order of the second arrangement and supplied the plus signs.

| Pairs | Sums |
| --- | --- |
| 1 + 2, 1 + 3, 1 + 4 | 3, 4, 5 |
| 2 + 3, 2 + 4 | 5, 6 |
| 3 + 4 | 7 |

The fourth entry has the same value as the third. One 5 comes from 1 and 4, the other from 2 and 3. This gives six entries in order, 3, 4, 5, 5, 6, 7.

Immediately below, a 3 appears five times. The figures beneath those threes are harder to read. I read them as 4, 5, 5, 6 and 7. A few lines farther down, below a cancellation, two successive pairs read 7 over 8.

<figure class="folio">
  <input id="pair-guide" type="checkbox" checked>
  <label for="pair-guide">Mark the repeated pairs</label>
  <a class="folio-frame" href="https://teche.museogalileo.it/iiif/2/Codici__ATLH__z__ATL.0366.1.jpg/815,1155,520,405/1300,/!0/default.jpg">
    <img src="{{ '/assets/images/leonardo/fives.jpg' | relative_url }}" width="1300" height="1013" loading="lazy" alt="At upper left, two stacks read as 3 over 5. Below the crossed-out trial are two stacks of 7 over 8. At right, the question and a triangle of pairs.">
    <svg class="pair-marks" viewBox="0 0 1300 1013" aria-hidden="true" fill="none" stroke="#006454" stroke-width="6">
      <rect x="246" y="13" width="117" height="145" rx="18"/>
      <rect x="105" y="163" width="118" height="121" rx="18"/>
      <rect x="90" y="682" width="130" height="270" rx="18" stroke="#a63614"/>
    </svg>
  </a>
  <figcaption>Detail of 183v. The two smaller outlines indicate the proposed readings of 3 over 5. The longer outline encloses two occurrences of 7 over 8. The outlines are modern and can be hidden.</figcaption>
</figure>

## Where the two readings differ

There is a simple way to account for Leonardo’s 21. The six original pairs can themselves be taken two at a time in fifteen ways. Six and fifteen make twenty-one.

The first five entries after the original six agree with this explanation. The 3 is paired in turn with 4, 5, 5, 6 and 7. If Leonardo continued through the same list, the next pair would be **4 with 5**. The manuscript gives **7 with 8**, twice.

Both figures have just appeared as sums. Three and four make seven. Three added to each of the two fives gives eight twice. The next group begins with these results in the same order.

The rest of the column follows one rule. Add the first number in a row to each of the others in turn. Keep the sums in order, including repetitions. They form the next row.

| First number | Other entries in the row | Resulting sums |
| ---: | --- | --- |
| 3 | 4, 5, 5, 6, 7 | 7, 8, 8, 9, 10 |
| 7 | 8, 8, 9, 10 | 15, 15, 16, 17 |
| 15 | 15, 16, 17 | 30, 31, 32 |
| 30 | 31, 32 | [61, 62] |
| [61] | [62] | 123 |

The rows are my reconstruction. The brackets mark a step inferred from the arithmetic. Partway down the column Leonardo changed the direction in which he wrote his numerals. The later figures are legible in the photograph without reflection.

<figure class="folio-portrait">
  <a href="https://teche.museogalileo.it/iiif/2/Codici__ATL__z__ATL.0366.1.jpg/pct:36,37,22,20/940,/0/default.jpg"><img src="{{ '/assets/images/leonardo/mixend.jpg' | relative_url }}" width="940" height="1211" loading="lazy" alt="Column with 15 over 15, 16 and 17, then 30 over 31 and 32, ending in 123. A separate addition appears to the right."></a>
  <figcaption>Biblioteca Ambrosiana, 183v, via Museo Galileo, original orientation. The column on the left ends in 123. A separate addition of 127 and 128 appears at upper right.</figcaption>
</figure>

The repeated 5 has a consequence several rows later. It produces two eights, then two fifteens. When the first 15 is paired with the second, the result is 30. That 30 survives on the page. Removing one 5 would give 31 at this point and a final sum of 63.

Twenty pairs are visible in this calculation. Counting the inferred last pairing gives 6 + 5 + 4 + 3 + 2 + 1, or **21 additions**. They produce only seventeen different sums. On this reading, 21 counts the operations and 123 is the value of the last sum.

There is a limit to what the last line can establish. Neither 61 nor 62 is clearly visible. Leonardo could have added the four preceding figures together, 30 + 31 + 30 + 32, to obtain 123 in a single step. The strongest evidence for the procedure lies higher up the column, where the two pairs of 7 and 8 lead to 15 over 15.

## The table of eight mixtures

Leonardo’s question begins with four *numbers* and ends with eight *mixtures*. The change of noun may explain why his second table begins differently. In the first calculation he makes six pairs from the four numbers. In the second he appears to take eight entries as already given.

<figure class="folio-portrait">
  <a href="https://teche.museogalileo.it/iiif/2/Codici__ATLH__z__ATL.0366.1.jpg/820,1290,387,516/1080,/!0/default.jpg"><img src="{{ '/assets/images/leonardo/triangle.jpg' | relative_url }}" width="1080" height="1440" loading="lazy" alt="Triangle beginning with seven stacks headed by 1. The bottom two stacks read 63 over 64 and 63 over 65."></a>
  <figcaption>The second table on 183v. The first numbers of the six rows are 1, 3, 7, 15, 31 and 63. Hoepli facsimile via Museo Galileo, reflected for reading.</figcaption>
</figure>

In the first row, 1 is paired with each number from 2 through 8. The sums run from 3 through 9. The next row begins with 3 over 4, just as the proposed rule requires. All 27 pairs in the triangle follow the same procedure.

The last two pairs are 63 with 64 and 63 with 65. Their sums are 127 and 128. Elsewhere on the same sheet, beside the first calculation, [Leonardo wrote 127 over 128 and added them to make 255](https://teche.museogalileo.it/iiif/2/Codici__ATL__z__ATL.0366.1.jpg/1337,1702,242,215/1090,/0/default.jpg).

If this addition completes the triangle, the answer to the question about eight mixtures is **28 operations**, ending in a sum of 255. The page gives no explicit answer of 28. No stroke joins the addition to the triangle. The case for joining them rests on the agreement of both numbers in the addition, in order.

[A faint figure below the triangle](https://teche.museogalileo.it/iiif/2/Codici__ATL__z__ATL.0366.1.jpg/pct:26,43,11,6/580,/!0/default.jpg) has also been read as 225. Giovanni Piumati’s [two transcriptions on page 113](https://bibdig.museogalileo.it/tecanew/opera?bid=395631_1&seq=133) disagree over the total of the separate addition. The reconstruction leaves the faint figure unexplained.

## What Leonardo meant by a mixture

In 1772, the mathematician Johann Heinrich Lambert considered a passage by Leonardo about mixing colours. In [sections 16–17 of his *Farbenpyramide*](https://www.kuttaka.org/~JHL/L1772b.pdf#page=19) he obtained the same total, 255, by counting every possible selection from eight colours in equal shares. He included each colour on its own. Applied to four colours, that method gives fifteen. Leonardo’s question on this sheet gives twenty-one.

Lambert made no reference to this manuscript. His calculation illustrates why the number 255 alone tells us so little about Leonardo’s purpose. [Andrea Bernardoni, writing in 2011, p. 93](https://www.academia.edu/7367817/), discussed the possible combinations of elements. The figures on 183v allow a more precise account of the arithmetic than of the materials Leonardo had in mind.

<details class="reading-test" markdown="1">
<summary>Reproducing the calculations in Python</summary>

The first calculation starts with the sums of all six original pairs. The second removes one of the two fives as a check. The third starts from the eight entries in the triangle.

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
assert reduce_list(list(range(1, 9))) == 255
```

</details>

## Sources and method

Piumati printed the figures on [pages 112–14 of the Hoepli edition](https://bibdig.museogalileo.it/tecanew/opera?bid=395631_1&seq=132). The order in which the sums become the next set of pairs is the interpretation proposed here.

I used AI agents for separate readings of the photographs, arithmetic checks and a search of the literature. The first independent reading recovered the sequence ending in 123. It took a second inspection, directed to the separate addition, to connect 127 and 128 to the triangle.

We read the [arithmetic chapter of Marinoni’s *La matematica di Leonardo da Vinci* (1982), pp. 11–18](https://bibdig.museogalileo.it/tecanew/opera?bid=326955&seq=13), searched the remaining text and checked the illustrations. We found no earlier explanation of the sequence in the material examined. For Marinoni’s [“L’aritmetica di Leonardo,” *Periodico di matematiche* 46 (1968), pp. 543–558](https://opac.museogalileo.it/imss/resource?uri=1058725), only [indexed word counts](https://babel.hathitrust.org/cgi/pt?id=uc1.b3981231) were available. These cannot resolve a question that depends on the arrangement of figures on a page.
