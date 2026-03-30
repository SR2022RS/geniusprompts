import Anthropic from '@anthropic-ai/sdk';

const STATIC_PROMPTS = {
  copywriting: [
    { prompt: "Craft a persuasive [type of text], tailored specifically to the interests and preferences of your [ideal customer persona]. Utilize data and insights to personalize your message and encourage [desired action] on your [website/product].", category: "Copywriting", variant: "Persuasive", tip: "Replace bracketed items with your specific details for best results." },
    { prompt: "Your [product/service] offers unique benefits that can solve the pain points of your [ideal customer persona]. Develop a [type of text] that effectively communicates these advantages and addresses any potential objections.", category: "Copywriting", variant: "Story-Driven", tip: "Focus on the transformation your product provides." },
    { prompt: "Create a sense of urgency with a [type of text] that makes your [ideal customer persona] feel [emotion] about your [product/service]. Use persuasive language and data to communicate the benefits of taking immediate action.", category: "Copywriting", variant: "Urgency-Focused", tip: "Use specific deadlines or limited quantities to boost urgency." },
    { prompt: "Establish trust and credibility with your [ideal customer persona] by highlighting the successes and testimonials of previous customers who have used your [product/service].", category: "Copywriting", variant: "Data-Backed", tip: "Include specific numbers and metrics from real testimonials." },
  ],
  email: [
    { prompt: "Craft an email that highlights the unique value proposition of your [product/service] and positions it as the ultimate solution for your [ideal customer persona].", category: "Email Marketing", variant: "Persuasive", tip: "Lead with the biggest benefit in your subject line." },
    { prompt: "Write an email that connects with your [ideal customer persona] on an emotional level by addressing their pain points and needs.", category: "Email Marketing", variant: "Story-Driven", tip: "Use 'you' language to make it personal." },
    { prompt: "Craft an email that creates a sense of exclusivity and urgency by offering a limited-time promotion or special deal to your [ideal customer persona].", category: "Email Marketing", variant: "Urgency-Focused", tip: "Add a countdown timer for maximum impact." },
    { prompt: "Compose an email that showcases the credibility and social proof of your [product/service] by sharing testimonials from previous satisfied customers.", category: "Email Marketing", variant: "Data-Backed", tip: "Feature your most relatable customer story." },
  ],
  blog: [
    { prompt: "Write a compelling [type of blog post] that addresses the specific pain points of your [ideal customer persona] and demonstrates how your [product/service] can uniquely solve their problems.", category: "Blog Writing", variant: "Persuasive", tip: "Start with a relatable problem statement." },
    { prompt: "Create a [type of blog post] that highlights the authentic experiences of your satisfied customers, sharing their testimonials and success stories.", category: "Blog Writing", variant: "Story-Driven", tip: "Use direct quotes for authenticity." },
    { prompt: "Develop an emotionally engaging [type of blog post] that speaks directly to the heart of your [ideal customer persona], evoking feelings of [emotion].", category: "Blog Writing", variant: "Urgency-Focused", tip: "Paint a vivid picture of the desired outcome." },
    { prompt: "Craft a persuasive [type of blog post] that showcases the unique features and benefits of your [product/service].", category: "Blog Writing", variant: "Data-Backed", tip: "Use comparison tables to highlight advantages." },
  ],
  social: [
    { prompt: "Create an Instagram story that uses humor and creativity to showcase how your [product/service] solves a unique problem faced by your [ideal customer persona].", category: "Social Media", variant: "Story-Driven", tip: "Keep each story slide to one key message." },
    { prompt: "Build an Instagram story that showcases the transformation of a customer who has used your [product/service], including before-and-after visuals.", category: "Social Media", variant: "Data-Backed", tip: "Use side-by-side comparisons for maximum impact." },
    { prompt: "Create a Twitter thread that will go viral and generate buzz around my [product/service] while showcasing its unique selling points.", category: "Social Media", variant: "Persuasive", tip: "Hook readers with a bold claim in tweet #1." },
    { prompt: "Write a Twitter thread that will create a sense of FOMO among my [ideal customer persona] by showcasing the limited availability of my [product/service].", category: "Social Media", variant: "Urgency-Focused", tip: "Share real metrics to prove scarcity." },
  ],
  ads: [
    { prompt: "Write a Facebook ad that will highlight the social responsibility and positive impact of my [brand/company] on the community.", category: "Ads & Campaigns", variant: "Story-Driven", tip: "Show the real people behind your brand's impact." },
    { prompt: "Write a Facebook ad that will emphasize the convenience and time-saving benefits of my [product/service] for my [ideal customer persona].", category: "Ads & Campaigns", variant: "Persuasive", tip: "Quantify the time saved with specific numbers." },
    { prompt: "Write a Facebook ad that will leverage the emotional appeal of my [product/service] by showcasing heartwarming stories and testimonials.", category: "Ads & Campaigns", variant: "Data-Backed", tip: "Use video testimonials for higher engagement." },
    { prompt: "Write a Facebook ad that will feature a limited-time offer or bundle deal that will create a sense of urgency.", category: "Ads & Campaigns", variant: "Urgency-Focused", tip: "Include a clear deadline and countdown." },
  ],
  growth: [
    { prompt: "Using the AARRR Pirate Metrics framework, write a marketing campaign outline for our [product/service] covering acquire, activate, retain, refer, and revenue.", category: "Growth Hacking", variant: "Data-Backed", tip: "Define one metric for each stage of the funnel." },
    { prompt: "Using the Lean Startup Methodology framework, outline a marketing campaign involving rapid experimentation for our [product/service].", category: "Growth Hacking", variant: "Persuasive", tip: "Start with your riskiest assumption first." },
    { prompt: "Write a marketing campaign using the Growth Flywheel framework describing continuous feedback loop growth for [product/service].", category: "Growth Hacking", variant: "Story-Driven", tip: "Identify the single metric that drives the flywheel." },
    { prompt: "Using the Bullseye Framework, write a campaign identifying the most valuable customer segments for our [product/service].", category: "Growth Hacking", variant: "Urgency-Focused", tip: "Test three channels simultaneously for fastest learning." },
  ],
  content: [
    { prompt: "Using the Before-After-Bridge framework, write a campaign highlighting the current [problem] faced by [ideal customer persona] and our [product/service] as the solution.", category: "Frameworks", variant: "Story-Driven", tip: "Make the 'before' state painfully relatable." },
    { prompt: "Write a social media post using the AIDA framework with an attention-grabbing headline, interest, desire, and clear call to action.", category: "Frameworks", variant: "Persuasive", tip: "Spend 80% of your effort on the headline." },
    { prompt: "Using the Storytelling framework, write a campaign about how our [product/service] helped [ideal customer persona] overcome [challenge].", category: "Frameworks", variant: "Story-Driven", tip: "Include a specific turning point in the story." },
    { prompt: "Using the Problem-Agitate-Solve framework, write copy identifying [problem], agitating urgency, then presenting [product/service] as the solution.", category: "Frameworks", variant: "Urgency-Focused", tip: "Agitate with real consequences of inaction." },
  ],
  sales: [
    { prompt: "Write a sales page building desire for [product/service] focusing on transformation using emotional triggers and social proof.", category: "Sales Copy", variant: "Persuasive", tip: "Lead with the end result, not the features." },
    { prompt: "Create a product description highlighting the top 3 benefits of [product/service] addressing the biggest objection upfront.", category: "Sales Copy", variant: "Data-Backed", tip: "Address the #1 objection in your opening line." },
    { prompt: "Write a closing argument for [product/service] creating urgency, reinforcing value, making it easy to say yes.", category: "Sales Copy", variant: "Urgency-Focused", tip: "Remove all friction from the purchase process." },
    { prompt: "Craft a value proposition for [product/service] explaining what it does, who it is for, and why it is better than alternatives.", category: "Sales Copy", variant: "Story-Driven", tip: "Use the 'Only we...' formula to differentiate." },
  ],
  productivity: [
    { prompt: "Help me design a weekly schedule optimizing productivity for [specific goal] with time blocks for deep work, meetings, and recovery.", category: "Productivity", variant: "Data-Backed", tip: "Schedule your most important task during your peak energy hours." },
    { prompt: "Create a prioritization system for my [role] helping identify tasks with the highest impact on [goal].", category: "Productivity", variant: "Persuasive", tip: "Use the Eisenhower Matrix as a starting framework." },
    { prompt: "Write a daily standup template keeping my team aligned and focused on [project] without wasting time.", category: "Productivity", variant: "Story-Driven", tip: "Limit standups to 15 minutes with a timer." },
    { prompt: "Design a decision-making framework for [type of decisions] helping evaluate options quickly based on [criteria].", category: "Productivity", variant: "Urgency-Focused", tip: "Define your non-negotiable criteria upfront." },
  ],
  learning: [
    { prompt: "Create a 30-day learning plan for mastering [skill] with daily activities, resources, and milestones.", category: "Learning", variant: "Data-Backed", tip: "Set weekly checkpoints to measure progress." },
    { prompt: "Design a study guide for [topic] covering core concepts, common pitfalls, and practical applications.", category: "Learning", variant: "Persuasive", tip: "Focus on application over memorization." },
    { prompt: "Write Socratic questions to deepen my understanding of [subject] challenging assumptions and critical thinking.", category: "Learning", variant: "Story-Driven", tip: "Ask 'why' at least 5 times to reach root understanding." },
    { prompt: "Create a spaced repetition schedule for learning [skill] maximizing retention with minimal daily time.", category: "Learning", variant: "Urgency-Focused", tip: "Review at 1, 3, 7, 14, and 30 day intervals." },
  ],
  selfhelp: [
    { prompt: "Act as a motivational coach and develop strategies to help me achieve [specific goal] with actionable steps.", category: "Self Help", variant: "Persuasive", tip: "Break your goal into weekly milestones." },
    { prompt: "Act as a life coach and suggest strategies to help me make better decisions and reach [objective].", category: "Self Help", variant: "Story-Driven", tip: "Journal your decisions to spot patterns." },
    { prompt: "Act as a personal trainer and devise the best fitness plan for someone at [fitness level] with goal of [fitness goal].", category: "Self Help", variant: "Data-Backed", tip: "Start with 3 days per week and build up." },
    { prompt: "Act as a mental health adviser using CBT and mindfulness to create strategies for managing [specific challenge].", category: "Self Help", variant: "Urgency-Focused", tip: "Practice one technique consistently before adding more." },
  ],
};

const CATEGORY_MAP = {
  'Auto-Detect': null,
  'Copywriting': 'copywriting',
  'Email Marketing': 'email',
  'Blog Writing': 'blog',
  'Social Media': 'social',
  'Ads & Campaigns': 'ads',
  'Growth Hacking': 'growth',
  'Frameworks': 'content',
  'Sales Copy': 'sales',
  'Productivity': 'productivity',
  'Learning': 'learning',
  'Self Help': 'selfhelp',
};

function getFallbackPrompts(category) {
  const key = CATEGORY_MAP[category] || 'copywriting';
  return STATIC_PROMPTS[key] || STATIC_PROMPTS.copywriting;
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { goal, category } = req.body;

    if (!goal) {
      return res.status(400).json({ error: 'Goal is required' });
    }

    const ANTHROPIC_API_KEY = process.env.ANTHROPIC_API_KEY;

    if (!ANTHROPIC_API_KEY) {
      console.error('Missing Anthropic API key, using fallback');
      return res.status(200).json({ prompts: getFallbackPrompts(category), source: 'library' });
    }

    const client = new Anthropic({ apiKey: ANTHROPIC_API_KEY });

    const message = await client.messages.create({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 1024,
      system: 'You are an expert prompt engineer. Generate 4 unique, highly effective AI prompts based on the user\'s goal. Each prompt should be specific, actionable, and optimized for getting the best results from AI tools. Return JSON array with objects containing: prompt, category, variant (one of: Persuasive, Story-Driven, Data-Backed, Urgency-Focused), and tip (one sentence on how to use it best). Return ONLY the JSON array, no other text.',
      messages: [
        { role: 'user', content: `Goal: ${goal}, Category: ${category || 'Auto-Detect'}` },
      ],
    });

    const text = message.content[0].text;
    let prompts;
    try {
      const jsonMatch = text.match(/\[[\s\S]*\]/);
      prompts = JSON.parse(jsonMatch ? jsonMatch[0] : text);
    } catch (parseError) {
      console.error('Failed to parse Claude response:', parseError);
      return res.status(200).json({ prompts: getFallbackPrompts(category), source: 'library' });
    }

    return res.status(200).json({ prompts, source: 'ai' });
  } catch (error) {
    console.error('Generate prompt error:', error);
    const { category } = req.body || {};
    return res.status(200).json({ prompts: getFallbackPrompts(category), source: 'library' });
  }
}
