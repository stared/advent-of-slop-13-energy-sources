# It all comes from the Sun

An animated energy diagram for [Day 13 of Advent of AI Slop](https://advent-of-slop.quesma.com/day/13/). Pick a food and drag the boundary between plant and animal calories in a 2,400 kcal day. Change electric cooking time to see the extra energy used.

Run locally with `pnpm install` and `pnpm dev`. Use `pnpm build` for the static site.

## Sources and assumptions

- [Alexander et al. via Our World in Data](https://ourworldindata.org/grapher/energy-efficiency-of-meat-and-dairy-production) supplies feed conversion efficiencies for milk, eggs, chicken and beef.
- [Journal of Experimental Botany](https://academic.oup.com/jxb/article/66/21/6535/2893306) discusses seasonal sunlight conversion in annual crops. The illustration assumes 1% and treats all biomass as available food or feed.
- [Qadir et al., Table IV](https://sja.aup.edu.pk/sj_pdf/2.pdf#page=6) provides the conventional tillage maize example for diesel and fertilizer. Applying this example to every plant calorie is an illustrative simplification. Cooking assumes a 1 kW appliance. The model omits transport, refrigeration, processing and food waste.

## How it was made

GPT-6 with Codex, using TypeScript, hand-coded SVG and CSS animation. Token usage was unavailable.
