export default async function handler(req, res) {
  const { uid, eid } = req.query;

  try {
    if (uid && eid) {
      console.log(`Email open tracked: subscriber=${uid}, email=${eid}, timestamp=${new Date().toISOString()}`);

      const BEEHIIV_API_KEY = process.env.BEEHIIV_API_KEY;
      if (BEEHIIV_API_KEY) {
        console.log(`Beehiiv tracking: uid=${uid}, eid=${eid}`);
      }
    }
  } catch (error) {
    console.error('Track open error:', error);
  }

  const pixel = Buffer.from(
    'R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7',
    'base64'
  );

  res.setHeader('Content-Type', 'image/gif');
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, proxy-revalidate');
  res.setHeader('Pragma', 'no-cache');
  res.setHeader('Expires', '0');
  res.status(200).send(pixel);
}
