---
title: "How Leonardo compared two theories of falling bodies"
date: 2026-12-20 12:10:00 +0000
description: "The two predictions first differ by a single dot. Five intervals into the fall, one is more than twice the other. The manuscript preserves a comparison that disappeared in print."
tags: [Leonardo, mechanics]
image: /assets/images/leonardo/four.jpg
---

*Qui nasce un dubbio*, Leonardo wrote on [folio 398r of the Codex Atlanticus](https://www.leonardodigitale.com/sfoglia/codice-atlantico/0398-r/). “Here a doubt arises.”

He was studying the way a stream of water narrows as it falls. To consider what happens to successive portions of the stream, he imagined releasing small balls at equal intervals of time. One ball would arrive at the bottom on each beat, just as one left the top. Yet at any given instant, the balls lower down would be moving faster and would lie farther apart.

The doubt concerned how those distances grew. Did each interval exceed the preceding one by a fixed amount, or did it bear a fixed ratio to it? Leonardo called the two progressions arithmetic and geometric.

The alternatives have long been known from the text. On the same page a line of dots gives us a way to compare them. **The numerals in both columns give the lengths of successive intervals on a single scale.** Two of those intervals end where there is no letter. Their positions can be recovered by counting the spaces between dots.

## The third interval

The narrow diagram lies below a note about 333 miles. It has letters down one side and two columns of figures down the other. In the inner column the figures increase by one, from 1 through 8. In the outer column they double, 1, 2, 4, 8, 16.

<figure class="folio-portrait">
  <a href="https://teche.museogalileo.it/iiif/2/Codici__ATL__z__ATL.0795.1.jpg/1220,2960,270,240/810,/!0/default.jpg"><img src="{{ '/assets/images/leonardo/four.jpg' | relative_url }}" width="810" height="720" loading="lazy" alt="Close view of the angled 3 beside the letter d, a small cross-shaped 4 farther left one level lower, and another 4 beside e."></a>
  <figcaption>Detail of the <a href="https://teche.museogalileo.it/iiif/2/Codici__ATL__z__ATL.0795.1.jpg/1040,2770,530,1440/full/!0/default.jpg">line of dots</a> on 398r, Biblioteca Ambrosiana, via Museo Galileo. The 3 is level with <em>d</em>. Two small marks connect the cross-shaped 4 at the far left to the next dot below. The lower 4, nearer the centre, belongs to the inner column.</figcaption>
</figure>

Both progressions begin with intervals of one and two spaces. Together these bring the count to three, at the letter *c*. In the inner column the next interval is three spaces long, ending at *d*, six spaces from the top. In the outer column the next interval is four spaces long. It must end one space below *d*.

That is where the outer 4 points. The placement is easy to miss in Giovanni Piumati’s [printed transcription, p. 456](https://bibdig.museogalileo.it/tecanew/opera?bid=395631_1&seq=476). Piumati set the 4 level with the 3 and omitted the line of dots. The [photographic plate in the same edition](https://teche.museogalileo.it/Codici/ATLH/z/ATL.0795.1.jpg) preserves the difference.

## Reading the full scale

I counted 37 marks, giving 36 spaces. I have taken the top mark as zero. The spacing of the ink marks varies, but each space counts as one division.

{% include pellet-scale.html %}

| Column | Lengths of successive intervals | Positions counted from the top |
| --- | --- | --- |
| Inner, beside *b* to *i* | 1, 2, 3, 4, 5, 6, 7, 8 | 1, 3, 6, 10, **15**, 21, 28, 36 |
| Outer | 1, 2, 4, 8, 16 | 1, 3, **7**, **15**, **31** |

The first two outer numerals lie nearly halfway between marks. Their placement in the table depends partly on the pattern farther down. The rest can be checked without deciding where either one belongs.

The inner 5 and the outer 8 both end at *f*. Counting back five spaces from *f* leads to *e*. Counting back eight leads to the mark just below *d*, where the outer 4 stands. From *d* itself the distance would be nine.

The last interval supplies a separate check. There are seven unlettered marks between *h* and *i*. The short stroke beside [the outer 16, shown here in the original orientation](https://teche.museogalileo.it/iiif/2/Codici__ATL__z__ATL.0795.1.jpg/1230,3575,270,360/810,/0/default.jpg), points to the third of them. That mark is exactly sixteen spaces from *f*.

The two progressions therefore reach *f* after different numbers of intervals. The arithmetic sequence takes five, the geometric sequence four. Compare them after five intervals apiece, and one ends at position 15 while the other has reached 31. A reader of the manuscript could make either comparison on the same line.

<details class="reading-test" markdown="1">
<summary>Checking the positions independently of the numeral values</summary>

This modern calculation uses the positions of the annotations while setting aside their numerical values and the columns they belong to. It starts both sequences at *c* (position 3) and requires both to pass through *f* (position 15), where two annotations coincide.

The seven remaining positions are 6, 7, 10, 21, 28, 31 and 36. Assigning 6 to the first sequence avoids counting the same division twice with the names exchanged. The other six positions can be divided in 64 ways. If the intervals in each sequence can stay the same or increase, only one division survives. The following code uses Python 3.10 or later.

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

The result depends on the choice of *c* as a shared starting point. Without that requirement, several divisions satisfy the test. The count tests the consistency of the reading once the marked positions have been chosen.

</details>

## What the dots represented

[Augusto Marinoni’s commentary of 1977](https://teche.museogalileo.it/LeoService/Servizio/Leo/Foglio?num=ATL.0795.1) treats the two progressions as alternatives. He took the inner numbers to mark successive beats and the dots to represent pellets passing a point. [Enzo Macagno, p. 130](https://iro.uiowa.edu/view/delivery/01IOWA_INST/12811186670002771/13811798600002771#page=183), and [e-Leo, block 9](https://www.leonardodigitale.com/sfoglia/codice-atlantico/0398-r/) preserve the order of the annotations, including the 16 between *h* and *i*. The count adds a more precise observation. It explains which of the seven intervening marks carries the 16, and why.

There is a reason to read the intervals as distances. In the passage headed *Difinizione*, Leonardo assigns the first stretch, *ab*, one unit of descent in one unit of time. On [407r](https://www.leonardodigitale.com/sfoglia/codice-atlantico/0407-r/) he describes the gaps between lead pellets released at equal intervals. [Carlo Pedretti identified 407 and 398](https://teche.museogalileo.it/LeoService/Servizio/Leo/Foglio?num=ATL.0813.1) as parts of the same sheet. He favored a date around 1500, though he also considered one closer to 1508.

There is a second reading. On [the reverse of 398](https://www.leonardodigitale.com/sfoglia/codice-atlantico/0398-v/) Leonardo considers differences in speed over equal heights. In [Paris manuscript M, 88r](https://www.leonardodigitale.com/sfoglia/manoscritto-m-dell-institut-de-france/0088-r/) he calculates successive differences. The writer of the outer 4 could have begun with marks at positions 3 and 7 and recorded the difference between them. Beginning with a gap of four and counting down from 3 would leave the same trace.

No unit on the diagram decides between these readings. What the page preserves is a comparison precise enough to locate the first disagreement between the two rules to a single space. Whether the marks record distances, changes of speed or a count of pellets remains open.

On [the other half of the sheet]({% post_url 2026-12-20-leonardos-missing-objection %}), Leonardo proposed a way to capture the pellets in flight. The sequence 3, 7, 15, 31 also occurs in a different context, in [his arithmetic of mixtures]({% post_url 2026-12-20-leonardos-two-fives %}).
