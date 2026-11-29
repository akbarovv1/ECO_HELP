/**
 * ECOHELP Telegram notification endpoint (Vercel serverless function).
 *
 * Required Vercel environment variables:
 *   TELEGRAM_BOT_TOKEN
 *   TELEGRAM_ADMIN_CHAT_ID
 */
module.exports = async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  }

  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_ADMIN_CHAT_ID;
  if (!token || !chatId) {
    return res.status(503).json({
      ok: false,
      error: 'Telegram secrets are not configured on the server'
    });
  }

  const origin = req.headers.origin;
  const host = req.headers.host;
  if (origin && host) {
    try {
      if (new URL(origin).host !== host) {
        return res.status(403).json({ ok: false, error: 'Origin not allowed' });
      }
    } catch (_) {
      return res.status(400).json({ ok: false, error: 'Invalid origin' });
    }
  }

  const body = req.body || {};
  const report = body.report || {};
  if (body.event !== 'new_report' || !report.id || !report.category) {
    return res.status(400).json({ ok: false, error: 'Invalid report payload' });
  }

  const clean = (value, max = 500) =>
    String(value || '').replace(/[<>]/g, '').replace(/\s+/g, ' ').trim().slice(0, max);

  const lines = [
    '🌿 ECOHELP — YANGI MUROJAAT',
    '',
    `🆔 Raqam: ${clean(report.id, 40)}`,
    `👤 Fuqaro: ${clean(report.user_name, 120) || 'Ko‘rsatilmagan'}`,
    `📞 Telefon: ${clean(report.user_phone, 40) || 'Kiritilmagan'}`,
    `📂 Toifa: ${clean(report.category, 120)}`,
    `⚠️ Muhimlik: ${clean(report.severity, 50) || 'Ko‘rsatilmagan'}`,
    `📍 Mahalla: ${clean(report.neighborhood, 120) || 'Ko‘rsatilmagan'}`,
    `🏠 Manzil: ${clean(report.address, 180) || 'Ko‘rsatilmagan'}`,
    `📝 Sarlavha: ${clean(report.title, 180) || 'Ko‘rsatilmagan'}`,
    `💬 Tavsif: ${clean(report.description, 700) || 'Ko‘rsatilmagan'}`,
    '',
    `🕒 Vaqt: ${clean(report.created_at, 50)}`
  ];

  try {
    const telegramResponse = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: chatId,
        text: lines.join('\n'),
        disable_web_page_preview: true
      })
    });

    const result = await telegramResponse.json();
    if (!telegramResponse.ok || !result.ok) {
      console.error('Telegram API error:', result.description || telegramResponse.status);
      return res.status(502).json({ ok: false, error: 'Telegram API rejected the message' });
    }

    return res.status(200).json({ ok: true });
  } catch (error) {
    console.error('Telegram request failed:', error);
    return res.status(502).json({ ok: false, error: 'Telegram service unavailable' });
  }
};
