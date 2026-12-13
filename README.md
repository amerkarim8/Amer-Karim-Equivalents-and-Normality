# Amer Karim — Equivalents and Normality (المكافئات والتركيز المكافئ)

An Arabic quantitative-chemistry page: the equivalent mass of an acid, base or salt, the normality of a solution made from a weighed mass, and the unknown concentration in a titration. The pages on these accounts cover molarity, molality, mass percent, ppm and mole fraction; none of them touched equivalents or normality.

Live page: https://amerkarim8.github.io/Amer-Karim-Equivalents-and-Normality/

## What it does

**Card 1 — the equivalent mass.** The number of equivalents in a mole is the hydrogens an acid gives, the hydroxides a base gives, or the total charge on a salt's formula unit, so

    equivalent mass = molar mass / n

The page reports the equivalent mass and repeats the two numbers it divided.

**Card 2 — the normality.** With the mass of solute, its equivalent mass and the volume of the solution,

    equivalents = mass / equivalent mass        N = equivalents / V

The page reports the equivalents, the normality in eq/L, and the plain concentration in g/L beside it, because the exam often asks for both.

**Card 3 — the titration.** At the end point `N₁ V₁ = N₂ V₂`, so

    N₂ = N₁ V₁ / V₂        molarity = N₂ / n

The page reports the unknown normality, the molarity that follows from the number of equivalents in a mole, and the product on each side so the student can see the balance.

## Refusals (all in Arabic)

- A molar mass, mass, equivalent mass or volume of zero or less.
- A number of equivalents in a mole that is not a positive whole number.
- A volume in the titration of zero or less.
- Anything that is not a number.

## Limits

- The number of equivalents in a mole is something you supply. The page does not read a formula and decide it for you, so a student who types 1 for sulphuric acid gets the wrong answer with no warning.
- Normality is only as good as the reaction it is defined against. A reaction that is not a simple neutralisation, such as a redox titration with a different electron count, needs its own n.
- The titration is a single-step calculation at the end point. There is no curve, no indicator choice and no allowance for a titre that is not concordant.
- Volumes are used in whatever unit you type, as long as both sides match; the page reports eq/L on the assumption that the concentration is in eq/L and the volumes cancel.
- No activity coefficients, no temperature correction and no density of the solution.

## Run it

    npm test

The suite runs on Node 18, 20 and 22 through GitHub Actions, and the page loads the same `lib.js` the tests load.

## Licence

MIT.
