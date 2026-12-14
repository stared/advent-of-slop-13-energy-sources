# It all comes from the Sun

One diagram for [Day 13 of Advent of AI Slop](https://advent-of-slop.quesma.com/day/13/). Compare five illustrative 2,400 kcal diets and choose the country where the food is cooked. The food mix and electricity mix are independent.

Run locally with `pnpm install` and `pnpm dev`. Use `pnpm build` for the static site.

All energy labels use kcal. All flows move left to right. Diets share a fixed scale with marked 100× enlargements on the two sunlight paths. The gas and petroleum branches split between farming and power generation. Ribbon thickness measures energy and dots indicate direction.

## Sources and assumptions

- [Alexander et al. via Our World in Data](https://ourworldindata.org/grapher/energy-efficiency-of-meat-and-dairy-production) supplies feed conversion efficiencies for milk, eggs, chicken and beef.
- [Journal of Experimental Botany](https://academic.oup.com/jxb/article/66/21/6535/2893306) discusses seasonal sunlight conversion in annual crops. The illustration assumes 1% and treats all biomass as available food or feed.
- [Qadir et al., Table IV](https://sja.aup.edu.pk/sj_pdf/2.pdf#page=6) provides the conventional tillage maize example for diesel and fertilizer. Petroleum diesel and [natural gas for ammonia](https://www.iea.org/reports/ammonia-technology-roadmap/executive-summary) are example pathways held constant across countries.
- [US EIA Table 8.1](https://www.eia.gov/electricity/annual/table.php?t=epa_08_01.html) provides 2024 average heat rates for coal, petroleum, natural gas and nuclear plants. These US averages are illustrative for other countries. Wind, hydro and other renewables enter at electricity output. Solar panels take light directly from the Sun at an assumed [20% conversion efficiency](https://www.energy.gov/cmei/systems/crystalline-silicon-photovoltaics-research). A dashed guide marks this very thin branch.
- [Our World in Data energy dataset](https://github.com/owid/energy-data) provides 2024 domestic electricity generation shares. The local grid.json contains coal, gas, oil, nuclear, solar, wind, hydro and other renewables in that order for 195 countries and territories. The model allocates 430 kcal of cooking electricity by generation share and omits trade, transport, refrigeration, processing and food waste.

## How it was made

GPT-6 with Codex, using TypeScript, hand-coded SVG and CSS animation. Token usage was unavailable.
