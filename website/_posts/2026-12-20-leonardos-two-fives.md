---
title: "Reconstructing Leonardo’s lost algorithm"
date: 2026-12-20 12:30:00 +0000
description: "Leonardo left two tables of numbers and no instructions for finishing them. One rule accounts for 47 pairs of numbers and leads to a calculation on another part of the page."
topics: [History, Mathematics]
tags: [Leonardo, mathematics]
image: /assets/images/leonardo/fives.jpg
---

The clue was a number that seemed to be wrong. In one of Leonardo da Vinci’s tables, a row starts with 1, the next with 3, then 7, then 15. Double the number and add one. The next row begins with 31.

In the calculation beside it, 3, 7 and 15 lead to **30**. Follow that 30 down the page and it explains why Leonardo needed to write the same sum twice.

About 1508, on a sheet now in the Biblioteca Ambrosiana in Milan, he put a question beside the two calculations.

> *Se di 4 numeri si fa 21 mistione, che si farà di 8 mistioni?*
>
> If four numbers yield 21 mixtures, what will eight mixtures yield?

The question survives on [folio 183v of the Codex Atlanticus](https://www.leonardodigitale.com/sfoglia/codice-atlantico/0183-v/). Leonardo named no substances. He began with the numbers 1, 2, 3 and 4 and set down the six ways of taking them in pairs. In his [1975 commentary](https://teche.museogalileo.it/LeoService/Servizio/Leo/Foglio?num=ATL.0366.1), Augusto Marinoni identified those pairs and added, *“Gli sviluppi successivi non sono così chiari.”* The subsequent steps are less clear.

I think we can recover the instructions that would let another person finish both calculations. That is what I mean by a lost algorithm. The numbers have been in print for more than a century. What went missing between the page and its readers was the way Leonardo carried one line into the next.

The most revealing part is what happens when two different mixtures have the same numerical value. Leonardo appears to have kept track of both. We can test that reading by dropping just one entry and watching the calculation go wrong several lines later.

<figure>
  <a href="https://teche.museogalileo.it/iiif/2/Codici__ATLH__z__ATL.0366.1.jpg/1000,795,780,370/1560,/!0/default.jpg"><img src="{{ '/assets/images/leonardo/pairs.jpg' | relative_url }}" width="1560" height="740" loading="lazy" alt="The numbers 1 through 4 above six pairings in two arrangements, side by side and stacked."></a>
  <figcaption>Leonardo da Vinci, <a href="https://teche.museogalileo.it/leonardo/foglio/index.html?lang=en&amp;num=ATL.0366.1">Codex Atlanticus 183v</a>, formerly 65v-a. The two arrangements of the six pairs. The cross-shaped numeral is a 4. Hoepli facsimile via Museo Galileo, reflected for reading.</figcaption>
</figure>

## How a search for falling water led to mixtures

I came to this sheet looking for evidence about [a drawing of falling pellets]({% post_url 2026-12-20-leonardos-falling-pellets %}). The marked distances in that drawing run 1, 3, 7, 15, 31. Had Leonardo ever written out the additions that produce those numbers?

We searched 5,458 transcriptions containing text, allowing for intervening figures and reversed order. The search returned 328 possible sheets. A few examples show how much can go wrong when you search a drawing as text. On [761r](https://www.leonardodigitale.com/sfoglia/codice-atlantico/0761-r/), the first four numbers are the tops of fractions. On [970r](https://teche.museogalileo.it/iiif/2/Codici__ATL__z__ATL.1939.1.jpg/pct:11,38,16,15/780,/180/default.jpg), the sums are unmistakable. Leonardo drew a line under 16 and 15 and got 31. He added 32 to 31 and got 63.

On 183v the numbers were scattered. Between 3 and 7, for example, came a whole series of other figures. Going back to the photograph made it clear why. They belonged to rows of pairs.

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

The repeated 5 explains the unexpected 30. It produces two eights, then two fifteens. When the first 15 is paired with the second, the result is 30. That 30 survives on the page. Removing one 5 would give 31 at this point and a final sum of 63.

An independent AI reading of the photograph initially took the second 5 for a 3. We can try that too. The next row would contain 7, 8, **6**, 9, 10. The two repeated pairs of 7 and 8 would disappear, and the column would end at 119. The later entries help us read a difficult digit higher up the page.

Twenty pairs are visible in this calculation. Counting the inferred last pairing gives 6 + 5 + 4 + 3 + 2 + 1, or **21 additions**. They produce only seventeen different sums. On this reading, 21 counts the operations and 123 is the value of the last sum.

There is a limit to what the last line can establish. Neither 61 nor 62 is clearly visible. Leonardo could have added the four preceding figures together, 30 + 31 + 30 + 32, to obtain 123 in a single step. The strongest evidence for the procedure lies higher up the column, where the two pairs of 7 and 8 lead to 15 over 15.

## The table of eight mixtures

Leonardo’s question begins with four *numbers* and ends with eight *mixtures*. The change of noun may explain why his second table begins differently. In the first calculation he makes six pairs from the four numbers. In the second he appears to take eight entries as already given.

<figure class="folio-portrait">
  <a href="https://teche.museogalileo.it/iiif/2/Codici__ATLH__z__ATL.0366.1.jpg/820,1290,387,516/1080,/!0/default.jpg"><img src="{{ '/assets/images/leonardo/triangle.jpg' | relative_url }}" width="1080" height="1440" loading="lazy" alt="Triangle beginning with seven stacks headed by 1. The bottom two stacks read 63 over 64 and 63 over 65."></a>
  <figcaption>The second table on 183v. The first numbers of the six rows are 1, 3, 7, 15, 31 and 63. Hoepli facsimile via Museo Galileo, reflected for reading.</figcaption>
</figure>

In the first row, 1 is paired with each number from 2 through 8. The sums run from 3 through 9. The next row begins with 3 over 4. Read that way, the triangle has 27 pairs in six rows. One lower digit, the 8 under a 3, could pass for a 9. Read it as 9 and the next row ought to end in two twelves. It ends in 11 and 12.

## A prediction we could check elsewhere on the page

By then I knew about a separate addition on the sheet. To see whether someone could get there from the triangle alone, I gave an AI reader photographs without the proposed solution or the printed transcriptions. The reader worked out the rule but could see no convincing result at the foot of the triangle.

Its first report left three numbers in brackets. The last two stacks read 63 over 64 and 63 over 65. Adding down each stack gives **127 and 128**. By the same rule those two numbers should now appear one above the other, giving **255**.

I then directed the reader to the area beside 123. Turn off the mirror reflection needed for the triangle, and this is what appears.

<figure class="folio-portrait">
  <a href="https://teche.museogalileo.it/iiif/2/Codici__ATL__z__ATL.0366.1.jpg/1337,1702,242,215/1090,/0/default.jpg"><img src="{{ '/assets/images/leonardo/addition.jpg' | relative_url }}" width="1090" height="968" loading="lazy" alt="A separate column in ordinary writing with 127 above 128, a horizontal rule and the sum 255."></a>
  <figcaption>Detail of 183v in the original orientation, via Museo Galileo. The two numbers above the line agree with the two sums from the foot of the triangle, even in their order.</figcaption>
</figure>

If this addition completes the triangle, the answer to the question about eight mixtures is **28 operations**, ending in a sum of 255. The page gives no explicit answer of 28. No stroke joins the addition to the triangle. The case for joining them rests on the agreement of both numbers in the addition, in order.

[A faint figure below the triangle](https://teche.museogalileo.it/iiif/2/Codici__ATL__z__ATL.0366.1.jpg/pct:26,43,11,6/580,/!0/default.jpg) has also been read as 225. Giovanni Piumati’s [two transcriptions on page 113](https://bibdig.museogalileo.it/tecanew/opera?bid=395631_1&seq=133) disagree over the total of the separate addition. The reconstruction leaves the faint figure unexplained.

## What counts as a different mixture

Imagine four jars marked A, B, C and D. One spoonful from A and one from D give you a quite different mixture from a spoonful each of B and C. Give those jars the numbers 1 through 4 and both mixtures score 5. If you were keeping only a list of totals, you could throw one away. If you were keeping recipes, you would lose one.

We can carry the thought experiment through the whole column. Give each ingredient its own tally and combine the tallies at each addition. The last mixture contains 28 parts A, 19 of B, 11 of C and 6 of D. Multiply those counts by the jar numbers and the result is 123. All 21 operations give distinct recipes, even though they give only 17 different numerical totals.

That offers a possible reason to preserve two identical sums. The jars are a modern illustration. Leonardo gives us no recipe, and the word *mistione* has a wide range in his writing. On [Arundel 194v](https://www.leonardodigitale.com/sfoglia/codice-arundel/0194-v/) he even uses it for combinations of angles.

In 1772, the mathematician Johann Heinrich Lambert considered a passage by Leonardo about mixing colours. In [sections 16–17 of his *Farbenpyramide*](https://www.kuttaka.org/~JHL/L1772b.pdf#page=19) he obtained the same total, 255, by counting every possible selection from eight colours in equal shares. He included each colour on its own. Applied to four colours, that method gives fifteen. Leonardo’s question on this sheet gives twenty-one.

Lambert made no reference to this manuscript. His calculation illustrates why the number 255 alone tells us so little about Leonardo’s purpose. [Andrea Bernardoni, writing in 2011, p. 93](https://www.academia.edu/7367817/), discussed the possible combinations of elements. The figures on 183v allow a more precise account of the arithmetic than of the materials Leonardo had in mind.

<details class="reading-test" markdown="1">
<summary>Reproducing the calculations in Python</summary>

[Download the pair-by-pair reconstruction (CSV)]({{ '/assets/data/leonardo/mixtures.csv' | relative_url }}). It separates the 47 positions in the two tables from the inferred pair and the detached addition. The sums are calculated. Two disputed digits are flagged.

Run the three readings of the short column and compare the results with the eight-entry triangle. The second part keeps a separate count for each jar.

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

## Sources and method

Piumati printed the figures on [pages 112–14 of the Hoepli edition](https://bibdig.museogalileo.it/tecanew/opera?bid=395631_1&seq=132). The order in which the sums become the next set of pairs is the interpretation proposed here.

AI agents helped search the transcriptions and literature, read the photographs and test the arithmetic. The search covered a partial corpus. We inspected selected photographs, including the apparent matches discussed here. The proposed rule is a reconstruction. Other procedures could reproduce the regular triangle alone. The irregular column gives us a way to choose between them.

We read the [arithmetic chapter of Marinoni’s *La matematica di Leonardo da Vinci* (1982), pp. 11–18](https://bibdig.museogalileo.it/tecanew/opera?bid=326955&seq=13), searched the remaining text and checked the illustrations. We found no earlier explanation of the sequence in the material examined. For Marinoni’s [“L’aritmetica di Leonardo,” *Periodico di matematiche* 46 (1968), pp. 543–558](https://opac.museogalileo.it/imss/resource?uri=1058725), only [indexed word counts](https://babel.hathitrust.org/cgi/pt?id=uc1.b3981231) were available. These cannot resolve a question that depends on the arrangement of figures on a page.
