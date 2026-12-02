import { mkdirSync, writeFileSync } from 'node:fs';

mkdirSync('/output', { recursive: true });
writeFileSync(
  '/output/entry.txt',
  'Breakfast is just dessert with better PR: pancakes are cake, muffins are cupcakes, and juice is soda in a blazer.'
);
