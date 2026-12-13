# It all comes from the Sun

An animated food energy diagram for [Day 13 of Advent of AI Slop](https://advent-of-slop.quesma.com/day/13/). Keep 2,000 kcal of plant foods and change the source of the last 400 kcal.

Run locally with `pnpm install` and `pnpm dev`. Use `pnpm build` for the static site.

## Sources and assumptions

- [Alexander et al. via Our World in Data](https://ourworldindata.org/grapher/energy-efficiency-of-meat-and-dairy-production) supplies feed conversion efficiencies for milk, eggs, chicken and beef.
- [Journal of Experimental Botany](https://academic.oup.com/jxb/article/66/21/6535/2893306) discusses seasonal sunlight conversion in annual crops. The illustration assumes 1% and treats all biomass as available food or feed. It excludes processing, food waste and industrial energy inputs from the calculation.

## How it was made

GPT-6 with Codex, using TypeScript, hand-coded SVG and CSS animation. Token usage was unavailable.
