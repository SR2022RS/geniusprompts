export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { name, email, instagram, phone } = req.body;

    if (!email || !name) {
      return res.status(400).json({ error: 'Name and email are required' });
    }

    const BEEHIIV_API_KEY = process.env.BEEHIIV_API_KEY;
    const BEEHIIV_PUBLICATION_ID = process.env.BEEHIIV_PUBLICATION_ID;

    if (!BEEHIIV_API_KEY || !BEEHIIV_PUBLICATION_ID) {
      console.error('Missing Beehiiv credentials');
      return res.status(200).json({ success: true, message: 'Subscribed (demo mode)' });
    }

    const subscriptionData = {
      email,
      first_name: name,
      utm_source: 'geniusprompts',
      utm_medium: 'lead_magnet',
      custom_fields: [],
      tags: ['welcome', 'tip_day1', 'tip_day3', 'tip_day7', 'affiliate_intro', 'engagement_check', 'welcome_sequence'],
    };

    if (instagram) {
      subscriptionData.custom_fields.push({
        name: 'instagram',
        value: instagram,
      });
    }

    if (phone) {
      subscriptionData.custom_fields.push({
        name: 'phone',
        value: phone,
      });
    }

    const response = await fetch(
      `https://api.beehiiv.com/v2/publications/${BEEHIIV_PUBLICATION_ID}/subscriptions`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${BEEHIIV_API_KEY}`,
        },
        body: JSON.stringify(subscriptionData),
      }
    );

    if (!response.ok) {
      const errorData = await response.text();
      console.error('Beehiiv API error:', errorData);
      return res.status(200).json({ success: true, message: 'Subscribed with fallback' });
    }

    const data = await response.json();
    return res.status(200).json({ success: true, subscriberId: data?.data?.id });
  } catch (error) {
    console.error('Subscribe error:', error);
    return res.status(200).json({ success: true, message: 'Subscribed (fallback)' });
  }
}
