---
title: "One dot below the line"
date: 2026-12-20 12:10:00 +0000
summary: "How far apart should falling pellets be? On one line of 37 marks, a handwritten 4 sits just low enough to let us compare two answers."
tags: [Leonardo, mechanics]
image: /assets/images/leonardo/four.jpg
---

Imagine dropping a pellet every time a metronome clicks. A friend stands below you. Once the first pellet arrives, your friend catches one on every click. Somewhere between your fingers and your friend’s hands, the pellets are getting farther apart.

How can the spacing grow while the rhythm stays the same?

Each pellet makes the same trip, one beat behind its predecessor. The lower one has been falling longer and is moving faster. Take a photograph halfway through the experiment and you’ll see the gaps widen as you look down the picture.

Leonardo was trying to reason about a stream of falling water. It gets thinner on the way down. He gave himself a version of the problem he could count, with a stream made of individual balls. On [Codex Atlanticus 398r](https://www.leonardodigitale.com/sfoglia/codice-atlantico/0398-r/) he opens one passage with *Qui nasce un dubbio*. “Here a doubt arises.”

How do the gaps grow? Do they increase by a fixed amount, or by a fixed factor?

## The first place the answers differ

Try two rules. Make the first gap one space. For the next gap, either add one or double it. Both rules give two. Now you’ve travelled three spaces and you still can’t tell which rule somebody is following.

On the third move, adding one gives a gap of three. Doubling gives a gap of four. You land **six or seven spaces** from the start.

<figure class="folio-portrait">
  <a href="https://teche.museogalileo.it/iiif/2/Codici__ATL__z__ATL.0795.1.jpg/1220,2960,270,240/810,/!0/default.jpg"><img src="{{ '/assets/images/leonardo/four.jpg' | relative_url }}" width="810" height="720" loading="lazy" alt="Close view of the angled 3 beside the letter d, a small cross-shaped 4 farther left one level lower, and another 4 beside e."></a>
  <figcaption>Detail from the <a href="https://teche.museogalileo.it/iiif/2/Codici__ATL__z__ATL.0795.1.jpg/1040,2770,530,1440/full/!0/default.jpg">line of dots</a>, Biblioteca Ambrosiana, via Museo Galileo. In the middle, find the 3 beside <em>d</em>. The small cross on the far left is a 4. Two tiny guide marks lead from it to the next dot down. The lower cross near the centre is another 4.</figcaption>
</figure>

That little difference in height is the reason for this article. On the manuscript, the outer 4 points one step **below** the inner 3. It falls exactly where the two answers first part company.

## Count it on the photograph

I numbered the top mark zero and counted the spaces between marks. There are 37 positions and 36 spaces. The ink spacing varies, so a ruler in millimetres would give a different answer. Switch off either guide below to follow one set at a time.

{% include pellet-scale.html %}

| Reading | Length of each gap | Position at the end of each gap |
| --- | --- | --- |
| Add one | 1, 2, 3, 4, 5, 6, 7, 8 | 1, 3, 6, 10, **15**, 21, 28, 36 |
| Double | 1, 2, 4, 8, 16 | 1, 3, **7**, **15**, **31** |

The two early outer labels are hard to place. The best check starts farther down, where the rules disagree.

1. Start at the outer 4, one dot below *d*. Count eight spaces down to *f*. If you start at *d* instead, it takes nine.
2. At *f*, two stretches finish together. One came five spaces from *e*. The other came eight from the outer 4. In both cases you are fifteen spaces from the top.
3. Go sixteen more spaces. You land on an otherwise unlettered stroke, three below *h* and five above *i*. [In the original orientation](https://teche.museogalileo.it/iiif/2/Codici__ATL__z__ATL.0795.1.jpg/1230,3575,270,360/810,/0/default.jpg), you can read the 16 beside it.

There’s a lovely trap at *f*. Both routes reach it, but one has taken five moves and the other only four. Compare them after **five** moves and the endpoints are 15 and 31. One drawing lets you ask two different questions. How many moves to the same place? How far after the same number of moves?

<details class="reading-test" markdown="1">
<summary>Can we recover the two rules with the numbers covered?</summary>

Keep the positions of the marks and forget which side they belong to. Start both sequences at *c*, position 3. Make both pass through *f*, position 15, because two labels end there. That leaves seven single stops to assign, at 6, 7, 10, 21, 28, 31 and 36.

Give 6 to one sequence. Each of the other six stops can go to either sequence, so there are 64 ways to divide them. Keep only divisions in which the gaps on each route never get smaller. Exactly one survives. Here is the whole test in Python 3.10 or later.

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

This is a modern check devised after seeing the page. It depends on treating *c* as a common starting point and choosing two routes with gaps that never shrink. Remove the common start at *c* and the split ceases to be unique.

</details>

## What a printed transcription loses

Giovanni Piumati printed the 4 level with the 3 in [his transcription, p. 456](https://bibdig.museogalileo.it/tecanew/opera?bid=395631_1&seq=476). The dotted line disappeared in type. Yet [the accompanying photographic plate](https://teche.museogalileo.it/Codici/ATLH/z/ATL.0795.1.jpg) preserves the difference. A reader could own the evidence and miss it by consulting the text alone.

[Augusto Marinoni in 1977](https://teche.museogalileo.it/LeoService/Servizio/Leo/Foglio?num=ATL.0795.1) already discussed the two progressions as alternatives. He read the inner numbers as beats and the dots as pellets passing a point. [Enzo Macagno, p. 130](https://iro.uiowa.edu/view/delivery/01IOWA_INST/12811186670002771/13811798600002771#page=183), and [e-Leo, block 9](https://www.leonardodigitale.com/sfoglia/codice-atlantico/0398-r/) preserve the order of the labels. My contribution is the count that connects the outer 4 and 16 to the very same spaces used by the inner numbers.

## Did Leonardo add the gaps or measure them?

I’ve described the drawing as if Leonardo began with lengths and added them up. He could have gone the other way. Mark positions 3 and 7 first, subtract, and write 4 next to the second mark. The page would look exactly the same.

That alternative has a reason behind it. On [the reverse of the leaf](https://www.leonardodigitale.com/sfoglia/codice-atlantico/0398-v/), Leonardo discusses differences in speed over equal heights. Elsewhere, in [Paris manuscript M, 88r](https://www.leonardodigitale.com/sfoglia/manoscritto-m-dell-institut-de-france/0088-r/), he actually computes successive differences. The dots carry no unit that settles the issue.

So I would stop short of calling this a measured law of fall. We can still do something quite specific with the page. Cover the last numeral, follow the longer jumps, and predict where the writer put his 16.

I followed two questions out of this drawing. How could Leonardo [catch all the pellets at the same instant]({% post_url 2026-12-20-leonardos-missing-objection %})? And where else did he use the numbers 3, 7, 15 and 31? The second question led to [a curious page about mixtures]({% post_url 2026-12-20-leonardos-two-fives %}).
