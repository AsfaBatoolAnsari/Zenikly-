import { products, type Product } from '../src/data/products';
import { BUDGET_RANGES, CATEGORY_MAP, type StyleAnswers, type StylePick } from '../src/types/ai';

function inBudget(p: Product, answers: StyleAnswers): boolean {
  const range = answers.budget ? BUDGET_RANGES[answers.budget] : undefined;
  if (!range) return true;
  return p.price >= range[0] && p.price <= range[1];
}

function matchesCategory(p: Product, answers: StyleAnswers): boolean {
  if (!answers.category || answers.category === 'Full Look' || answers.category === 'Gift') return true;
  const target = CATEGORY_MAP[answers.category] ?? answers.category;
  return p.category === target;
}

function scoreProduct(p: Product, answers: StyleAnswers): number {
  // Category and budget are enforced as hard filters upstream — everything reaching
  // this function already matches them, so scoring here only ranks the soft signals.
  let score = 55;
  if (answers.occasion && p.occasions.includes(answers.occasion)) score += 14;
  if (answers.style && p.styles.includes(answers.style)) score += 12;
  if (answers.colors.length) {
    const matches = answers.colors.filter((c) => p.colorFamily.includes(c)).length;
    score += Math.min(matches, 2) * 6;
  }
  const range = answers.budget ? BUDGET_RANGES[answers.budget] : undefined;
  if (range) {
    const mid = (range[0] + Math.min(range[1], range[0] + 400)) / 2;
    score += 6 - Math.min(5, Math.abs(p.price - mid) / 70);
  }
  score += (p.rating - 4.5) * 8;
  return Math.max(45, Math.min(99, Math.round(score)));
}

function reasonFor(p: Product, answers: StyleAnswers): string {
  const bits: string[] = [];
  if (answers.category && matchesCategory(p, answers) && answers.category !== 'Full Look' && answers.category !== 'Gift') bits.push(`exactly the ${p.category.toLowerCase()} you asked for`);
  if (answers.style && p.styles.includes(answers.style)) bits.push(`fits your ${answers.style.toLowerCase()} style`);
  if (answers.occasion && p.occasions.includes(answers.occasion)) bits.push(`suited for ${answers.occasion.toLowerCase()}`);
  if (answers.colors.length && answers.colors.some((c) => p.colorFamily.includes(c))) bits.push('matches your color palette');
  if (answers.budget) bits.push('within your budget');
  if (!bits.length) bits.push('a versatile pick from your edit');
  return bits.slice(0, 2).join(' and ') + '.';
}

export function fallbackPicks(answers: StyleAnswers, limit = 6): StylePick[] {
  // Stage 1: hard-filter to items that actually satisfy what the user asked for.
  let pool = products.filter((p) => matchesCategory(p, answers) && inBudget(p, answers));

  // Stage 2: relax budget only (never category) if the strict pool is too small to fill the grid.
  if (pool.length < Math.min(limit, 3)) {
    pool = products.filter((p) => matchesCategory(p, answers));
  }
  if (pool.length === 0) pool = products;

  const scored = pool
    .map((p) => ({ p, score: scoreProduct(p, answers) }))
    .sort((a, b) => b.score - a.score)
    .slice(0, limit);

  return scored.map(({ p, score }, idx) => ({
    productId: p.id,
    matchPct: score,
    reason: reasonFor(p, answers),
    best: idx === 0,
  }));
}
