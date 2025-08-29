const { default: makeWASocket, useSingleFileAuthState } = require('@whiskeysockets/baileys');
const express = require('express');
const app = express();
const { state, saveState } = useSingleFileAuthState('./auth_info.json');

app.use(express.json());

let sock;

async function startSock() {
  sock = makeWASocket({ auth: state });
  sock.ev.on('creds.update', saveState);
}
startSock();

app.post('/send-message', async (req, res) => {
  const { to, message } = req.body;
  try {
    await sock.sendMessage(to + '@s.whatsapp.net', { text: message });
    res.json({ status: 'sent' });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

app.listen(3000, () => console.log('WhatsApp API server running on port 3000'));
