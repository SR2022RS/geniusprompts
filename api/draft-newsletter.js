import Anthropic from '@anthropic-ai/sdk';

const AFFILIATES = [
  { name: 'Copy.ai', url: 'https://copy.ai/affiliate', commission: '45% recurring', niche: 'AI writing' },
  { name: 'Jasper AI', url: 'https://jasper.ai/affiliate', commission: '30% recurring', niche: 'AI writing' },
  { name: 'Beehiiv', url: 'https://beehiiv.com/affiliate', commission: '50% recurring', niche: 'Newsletter' },
  { name: 'GoHighLevel', url: 'https://gohighlevel.com/affiliate', commission: '40% recurring', niche: 'CRM' },
  { name: 'Surfer SEO', url: 'https://surferseo.com/affiliate', commission: '25% recurring', niche: 'SEO' },
];

const CATEGORY_AFFILIATE_MAP = {
  copywriting: ['Copy.ai', 'Jasper AI'],
  email: ['Copy.ai', 'Jasper AI'],
  blog: ['Copy.ai', 'Jasper AI'],
  content: ['Copy.ai', 'Jasper AI'],
  ads: ['GoHighLevel', 'Copy.ai'],
  growth: ['GoHighLevel', 'Copy.ai'],
  sales: ['GoHighLevel', 'Copy.ai'],
  productivity: ['Beehiiv'],
  learning: ['Beehiiv'],
  social: ['Jasper AI', 'Copy.ai'],
  selfhelp: ['Beehiiv'],
};

function getAffiliate(category) {
  const names = CATEGORY_AFFILIATE_MAP[category] || ['Copy.ai'];
  const name = names[Math.floor(Math.random() * names.length)];
  const affiliate = AFFILIATES.find(a => a.name === name) || AFFILIATES[0];
  return {
    ...affiliate,
    trackedUrl: `${affiliate.url}?utm_source=geniusprompts&utm_medium=newsletter&utm_campaign=${category || 'general'}`,
  };
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { topic, affiliateCategory } = req.body;

    if (!topic) {
      return res.status(400).json({ error: 'Topic is required' });
    }

    const affiliate = getAffiliate(affiliateCategory);
    const ANTHROPIC_API_KEY = process.env.ANTHROPIC_API_KEY;

    if (!ANTHROPIC_API_KEY) {
      return res.status(200).json({
        subject: `This Week: Master ${topic} with AI Prompts`,
        body: `Hey there!\n\nThis week we're diving into ${topic}.\n\nPOWER PROMPT:\nUse this prompt to level up your ${topic} game:\n"Help me create a comprehensive ${topic} strategy that includes actionable steps, metrics to track, and a 30-day implementation plan."\n\nQUICK HITS:\n- Always provide context in your prompts\n- Use specific numbers and metrics\n- Ask for step-by-step breakdowns\n\nTOOL OF THE WEEK: ${affiliate.name}\n${affiliate.niche} tool with ${affiliate.commission} commission.\nCheck it out: ${affiliate.trackedUrl}\n\nCOMMUNITY SPOTLIGHT:\n[Feature a subscriber success story here]\n\nKeep prompting!\nThe GeniusPrompts Team`,
        affiliateLink: affiliate.trackedUrl,
        affiliateName: affiliate.name,
        estimatedRevenue: '$47-$197 per conversion',
      });
    }

    const client = new Anthropic({ apiKey: ANTHROPIC_API_KEY });

    const message = await client.messages.create({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 2048,
      system: `You are an expert newsletter writer for GeniusPrompts, an AI prompting tool for marketers and entrepreneurs. Write engaging newsletters that teach prompt engineering while naturally incorporating affiliate recommendations. Always write in a friendly, expert tone. Format with clear sections.

Draft the newsletter using this exact structure:
SUBJECT: compelling subject line
HOOK: 2-3 sentence relatable opener
POWER PROMPT: featured prompt with explanation
QUICK HITS: 3 bullet prompt tips
TOOL OF THE WEEK: recommendation for ${affiliate.name} (${affiliate.niche}, ${affiliate.commission}) - link: ${affiliate.trackedUrl}
COMMUNITY SPOTLIGHT: placeholder for subscriber feature
CALL TO ACTION: single clear CTA

Return the newsletter as plain text with clear section headers.`,
      messages: [
        { role: 'user', content: `Write a newsletter about: ${topic}. Featured affiliate: ${affiliate.name} (${affiliate.niche}).` },
      ],
    });

    const body = message.content[0].text;
    const subjectMatch = body.match(/SUBJECT:\s*(.+)/i);
    const subject = subjectMatch ? subjectMatch[1].trim() : `This Week: Master ${topic} with AI Prompts`;

    return res.status(200).json({
      subject,
      body,
      affiliateLink: affiliate.trackedUrl,
      affiliateName: affiliate.name,
      estimatedRevenue: '$47-$197 per conversion',
    });
  } catch (error) {
    console.error('Draft newsletter error:', error);
    return res.status(500).json({ error: 'Failed to draft newsletter' });
  }
}
