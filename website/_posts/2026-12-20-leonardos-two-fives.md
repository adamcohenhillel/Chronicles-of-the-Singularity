---
title: "Why Leonardo needed two fives"
date: 2026-12-20 12:30:00 +0000
summary: "On a page about mixtures, two pairs add up to five. Keep both and a calculation that puzzled Leonardo’s editor runs all the way to 123."
tags: [Leonardo, mathematics]
image: /assets/images/leonardo/fives.jpg
---

I think I can explain why a column of figures in Leonardo da Vinci’s notebook ends in **123**. The key is what he did when he got the same answer twice.

The sheet is in Milan’s Biblioteca Ambrosiana, in the *Codex Atlanticus*. It dates to about 1508. On the [back of leaf 183](https://www.leonardodigitale.com/sfoglia/codice-atlantico/0183-v/), Leonardo asks a question that sounds like the beginning of a school exercise.

> If four numbers yield 21 mixtures, what will eight mixtures yield?

That is my translation. Notice the shift from *numbers* to *mixtures*. We’ll come back to it. First, try to get 21.

<figure>
  <a href="https://teche.museogalileo.it/iiif/2/Codici__ATLH__z__ATL.0366.1.jpg/1000,795,780,370/1560,/!0/default.jpg"><img src="{{ '/assets/images/leonardo/pairs.jpg' | relative_url }}" width="1560" height="740" loading="lazy" alt="The numbers 1 through 4 above six pairings in two arrangements, side by side and stacked."></a>
  <figcaption>Leonardo, <a href="https://teche.museogalileo.it/leonardo/foglio/index.html?lang=en&amp;num=ATL.0366.1">Codex Atlanticus 183v</a>, formerly 65v-a. Hoepli facsimile via Museo Galileo, reflected to read the mirror writing. At right, read each pair from top to bottom. The cross-shaped digit is a 4.</figcaption>
</figure>

## Six is easy

Take the numbers 1, 2, 3 and 4. Pair each one with every other one, once. Leonardo shows the pairs in two arrangements. Here they are with my plus signs.

| Pairs | Sums |
| --- | --- |
| 1 + 2, 1 + 3, 1 + 4 | 3, 4, **5** |
| 2 + 3, 2 + 4 | **5**, 6 |
| 3 + 4 | 7 |

The two fives come from different pairs. Think of two parcels that each weigh five pounds. One contains a one-pound weight and a four-pound weight. The other contains a two and a three. You still have two parcels.

That gives us a list of six entries, **3, 4, 5, 5, 6, 7**. On the sheet just below, Leonardo writes a 3 five times. Under those threes are the other five entries in the list.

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
  <figcaption>Same facsimile, farther down. The two small boxes mark the proposed readings of 3 over 5. The long box marks 7 over 8 twice. Switch off the guides to judge the difficult digits yourself.</figcaption>
</figure>

## Two ways to make 21

Here’s a good reason to doubt the need for an algorithm. We made six pairs. We can now take every possible pair of those six entries. That makes fifteen more. Six plus fifteen gives exactly the number in Leonardo’s question.

For the first five steps this explanation works beautifully. Pair 3 with each of 4, 5, 5, 6 and 7.

**What comes next?** If we keep listing pairs from the same six entries in the same order, the next pair is 4 with 5. Look below the crossed-out figures. We get 7 with 8. Then 7 with 8 again.

Those are the results we just made. Add 3 to 4 and you get 7. Add 3 to each five and you get two eights.

That suggests a different rule. **Take the first entry, add it to each remaining entry, and use the answers as the next list. Keep equal answers in their places.** Repeat until one number is left.

| First entry | Add it to each of these | Next list |
| ---: | --- | --- |
| 3 | 4, 5, 5, 6, 7 | 7, **8, 8**, 9, 10 |
| 7 | 8, 8, 9, 10 | **15, 15**, 16, 17 |
| 15 | 15, 16, 17 | **30**, 31, 32 |
| 30 | 31, 32 | [61, 62] |
| [61] | [62] | **123** |

The headings, brackets and division into rounds are mine. Below is the part of the sheet where you can check the result. Leonardo changes the direction of his numerals partway through, so this time the photograph is the right way round for the two-digit sums.

<figure class="folio-portrait">
  <a href="https://teche.museogalileo.it/iiif/2/Codici__ATL__z__ATL.0366.1.jpg/pct:36,37,22,20/940,/0/default.jpg"><img src="{{ '/assets/images/leonardo/mixend.jpg' | relative_url }}" width="940" height="1211" loading="lazy" alt="Column with 15 over 15, 16 and 17, then 30 over 31 and 32, ending in 123. A separate addition appears to the right."></a>
  <figcaption>Biblioteca Ambrosiana, 183v, via Museo Galileo, original orientation. Follow the left column from 15 over 15 to the isolated 123. Save the addition at upper right for the next test.</figcaption>
</figure>

There are **twenty visible pairs** in this calculation. We infer the last pairing. Neither 61 nor 62 is clearly written. Leonardo could have added the last four figures in one go, since 30 + 31 + 30 + 32 also gives 123.

With that final pairing, the count is 6 + 5 + 4 + 3 + 2 + 1 = **21 operations**. Only 17 different sums occur. The distinction explains how 21 and 123 can both be answers on the same page. One counts the work. The other is the result.

<details class="reading-test" markdown="1">
<summary>Try it without the second five</summary>

Start with 3, 4, 5, 6, 7. The next lists are 7, 8, 9, 10 and then 15, 16, 17. Now the first sum is **31**. You have lost the 30 on the sheet. You finish at **63**.

Here is the entire procedure in Python. Change the starting list to test a different reading of the ink.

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

## A second test on the same sheet

The larger triangle begins with eight entries. This time Leonardo goes straight to pairing **1 with each of the other seven**. He skips the initial step of listing every possible pair. Perhaps the eight *mixtures* in the question are already prepared. That would explain the different start, though the text never says so.

<figure class="folio-portrait">
  <a href="https://teche.museogalileo.it/iiif/2/Codici__ATLH__z__ATL.0366.1.jpg/820,1290,387,516/1080,/!0/default.jpg"><img src="{{ '/assets/images/leonardo/triangle.jpg' | relative_url }}" width="1080" height="1440" loading="lazy" alt="Triangle beginning with seven stacks headed by 1. The bottom two stacks read 63 over 64 and 63 over 65."></a>
  <figcaption>Hoepli facsimile via Museo Galileo, reflected. Follow the first number of each row down the left edge. The top figures go 1, 3, 7, 15, 31, 63.</figcaption>
</figure>

The same rule now reproduces all 27 pairs in the triangle. Its last two are 63 with 64 and 63 with 65. Before looking back at the previous photograph, add them.

You should need **127 and 128** for one final operation.

There they are, away from the triangle, in the separate addition at upper right in the colour photograph. They give **255**. No line connects that addition to the triangle. The match between both inputs is why I think they belong together.

A complication survives. [A faint mark below the triangle](https://teche.museogalileo.it/iiif/2/Codici__ATL__z__ATL.0366.1.jpg/pct:26,43,11,6/580,/!0/default.jpg) has been read as 225. Giovanni Piumati’s [printed page 113](https://bibdig.museogalileo.it/tecanew/opera?bid=395631_1&seq=133) even gives conflicting readings of the separate total in its two transcriptions. I cannot account for the faint 225. Anyone checking this argument should see it.

## How much was already known?

Piumati printed the numbers more than a century ago. [Andrea Bernardoni, *Elementi, sostanze naturali, atomi* (2011), p. 93](https://www.academia.edu/7367817/), discussed the possible combinations of elements. In [his 1975 commentary](https://teche.museogalileo.it/LeoService/Servizio/Leo/Foglio?num=ATL.0366.1), Augusto Marinoni identified the opening six pairs. Then he wrote *“Gli sviluppi successivi non sono così chiari.”* The subsequent steps are less clear.

I can see why. The obvious way to count combinations already gives a perfect 21. To see where it breaks down you have to follow the individual entries past a cancellation, accept two identical pairs and then switch reading direction. Leonardo left no instructions for doing any of that.

I used AI agents to separate three jobs. One reading started from the photograph. Another tested the arithmetic. Others looked for an earlier explanation. The fresh reading recovered the route to 123 but missed the detached addition until a second, directed inspection. That makes the two results different in strength.

We read the [arithmetic chapter of Marinoni’s *La matematica di Leonardo da Vinci* (1982), pp. 11–18](https://bibdig.museogalileo.it/tecanew/opera?bid=326955&seq=13), searched the rest and checked the illustrations. We found no account of this procedure. For [“L’aritmetica di Leonardo,” *Periodico di matematiche* 46 (1968), pp. 543–558](https://opac.museogalileo.it/imss/resource?uri=1058725), we could check only [the scan’s indexed word counts](https://babel.hathitrust.org/cgi/pt?id=uc1.b3981231). Those can miss entire diagrams. I cannot claim a first.

What I can offer is a prediction you can test on the page. Keep both fives and you know where to look for a pair of fifteens, why the next number is 30, and how the column reaches 123. Lose one five and all three clues disappear.
