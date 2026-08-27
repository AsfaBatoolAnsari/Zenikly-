import Anthropic from '@anthropic-ai/sdk';
import { products, type Product } from '../src/data/products';
import { BUDGET_RANGES, CATEGORY_MAP, type StyleAnswers, type StylePick } from '../src/types/ai';
import { fallbackPicks } from './fallbackScorer';

function violatesHardConstraints(p: Product, answers: StyleAnswers): boolean {
  if (answers.category && answers.category !== 'Full Look' && answers.category !== 'Gift') {
    const target = CATEGORY_MAP[answers.category] ?? answers.category;
    if (p.category !== target) return true;
  }
  const range = answers.budget ? BUDGET_RANGES[answers.budget] : undefined;
  if (range && (p.price < range[0] || p.price > range[1])) return true;
  return false;
}

const MODEL = process.env.ANTHROPIC_MODEL || 'claude-sonnet-5';

let client: Anthropic | null = null;
function getClient(): Anthropic | null {
  if (!process.env.ANTHROPIC_API_KEY) return null;
  if (!client) client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });
  return client;
}

const catalogForPrompt = products.map((p) => ({
  id: p.id,
  name: p.name,
  category: p.category,
  price: p.price,
  occasions: p.occasions,
  styles: p.styles,
  colorFamily: p.colorFamily,
  description: p.description,
}));

const pickTool: Anthropic.Tool = {
  name: 'return_style_picks',
  description: 'Return the ranked product picks for the customer, chosen strictly from the given catalog ids.',
  input_schema: {
    type: 'object',
    properties: {
      picks: {
        type: 'array',
        minItems: 4,
        maxItems: 6,
        items: {
          type: 'object',
          properties: {
            productId: { type: 'string', enum: products.map((p) => p.id) },
            matchPct: { type: 'integer', minimum: 40, maximum: 99, description: 'How well this item matches the customer, 40-99.' },
            reason: { type: 'string', description: 'One short sentence, personal and specific, explaining why this item was picked.' },
          },
          required: ['productId', 'matchPct', 'reason'],
        },
      },
    },
    required: ['picks'],
  },
};

export async function getStylePicks(answers: StyleAnswers): Promise<{ picks: StylePick[]; source: 'ai' | 'fallback' }> {
  const anthropic = getClient();
  if (!anthropic) {
    return { picks: fallbackPicks(answers), source: 'fallback' };
  }

  try {
    const msg = await anthropic.messages.create({
      model: MODEL,
      max_tokens: 1024,
      tools: [pickTool],
      tool_choice: { type: 'tool', name: 'return_style_picks' },
      messages: [
        {
          role: 'user',
          content: `You are Zenikly's AI personal stylist. A customer answered a style questionnaire. Pick the 4-6 best products for them from the catalog below, ranked best-first, with a personalized match percentage and a short one-sentence reason each grounded in their actual answers.

Customer answers:
${JSON.stringify(answers, null, 2)}

Catalog:
${JSON.stringify(catalogForPrompt, null, 2)}

Hard requirements — every pick MUST satisfy these, no exceptions:
1. If "category" is set to a specific category (not "Full Look" or "Gift"), only pick products whose category field matches it under this mapping: Bag→Bags, Dress→Dresses, Blazer→Outerwear, Shoes→Shoes, Jewelry→Jewelry.
2. If "budget" is set, only pick products whose price falls within that budget range.

Within those constraints, rank and select by how well each item matches their occasion, style, and color preferences — keep the picks coherent as a set (a plausible outfit/edit). Only use productId values that exist in the catalog.`,
        },
      ],
    });

    const toolUse = msg.content.find((block): block is Anthropic.ToolUseBlock => block.type === 'tool_use');
    if (!toolUse) return { picks: fallbackPicks(answers), source: 'fallback' };

    const input = toolUse.input as { picks: StylePick[] };
    const productMap = new Map(products.map((p) => [p.id, p]));
    // Trust the model for ranking, but never trust it alone for hard constraints — verify every pick ourselves.
    const picks = input.picks.filter((p) => {
      const product = productMap.get(p.productId);
      return !!product && !violatesHardConstraints(product, answers);
    });
    if (!picks.length) return { picks: fallbackPicks(answers), source: 'fallback' };

    picks.sort((a, b) => b.matchPct - a.matchPct);
    picks[0] = { ...picks[0], best: true };
    return { picks, source: 'ai' };
  } catch (err) {
    console.error('AI stylist call failed, using fallback scorer:', err);
    return { picks: fallbackPicks(answers), source: 'fallback' };
  }
}
