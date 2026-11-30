exports.handler = async function (event) {
  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, body: 'Method Not Allowed' };
  }

  try {
    const data = JSON.parse(event.body);
    const BOT_TOKEN = '9091879704:AAFShp2k9Mg7xiPnZUgQ6LwsO7vLzy-Y754';
    const CHAT_ID = '6037575568';

    const text = `🔥 Нова заявка з сайту Misha.Web!\n\n` +
                 `👤 Ім'я: ${data.name}\n` +
                 `📞 Телефон: ${data.phone}\n` +
                 `📝 Завдання: ${data.task}`;

                const url = 'https://api.' + 'telegram.org/bot' + BOT_TOKEN + '/sendMessage';
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: CHAT_ID,
        text: text
      })
    });

    const result = await response.json();
    return {
      statusCode: 200,
      body: JSON.stringify({ ok: result.ok })
    };
  } catch (err) {
    return {
      statusCode: 500,
      body: JSON.stringify({ ok: false })
    };
  }
};

