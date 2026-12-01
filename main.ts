import { mkdirSync, writeFileSync } from "node:fs";

const pitch =
  "One kilo of pizza, zero guilt trip — a whole pie that eats like a treat and fuels like a meal. The base is a two-ingredient dough: 250g Greek yogurt kneaded with 250g self-raising flour, spread with garlicky tomato passata and oregano. Then 300g sliced chicken breast and 150g low-fat mozzarella, melting into golden bubbles. That adds up to roughly 170g of protein in the full kilo — about 42g a quarter. Crisp-edged crust, soft inside, juicy chicken in every bite. Supermarket ingredients, a home oven, 20 minutes at 220°C, and it feeds four — or one very happy lifter.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", pitch, "utf8");
