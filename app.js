const form = document.querySelector('#chatForm');
const input = document.querySelector('#message');
const messages = document.querySelector('#messages');
const statusLine = document.querySelector('#status');
const send = document.querySelector('.send');

function addBubble(role, text) {
  const item = document.createElement('div');
  item.className = `bubble ${role}`;
  const label = document.createElement('b');
  label.textContent = role === 'ai' ? 'KING AI' : 'אתה';
  const body = document.createElement('p');
  body.textContent = text;
  item.append(label, body);
  messages.append(item);
  messages.scrollTop = messages.scrollHeight;
}

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  const message = input.value.trim();
  if (!message) return;
  addBubble('user', message);
  input.value = '';
  send.disabled = true;
  statusLine.textContent = 'KING AI חושב...';
  try {
    const response = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message })
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || 'Request failed');
    addBubble('ai', data.answer);
    statusLine.textContent = 'מחובר לשרת הצ׳אט.';
  } catch (error) {
    addBubble('ai', `לא הצלחתי להתחבר: ${error.message}`);
    statusLine.textContent = 'צריך לבדוק את הגדרות השרת.';
  } finally {
    send.disabled = false;
    input.focus();
  }
});

document.querySelectorAll('.tab').forEach(button => {
  button.addEventListener('click', () => {
    document.querySelectorAll('.tab').forEach(x => x.classList.remove('active'));
    button.classList.add('active');
    const chat = button.dataset.tab === 'chat';
    document.querySelector('#chatPanel').hidden = !chat;
    document.querySelector('#mediaPanel').hidden = chat;
    if (!chat) {
      document.querySelector('#mediaTitle').textContent = button.dataset.tab === 'image' ? 'יצירת תמונות' : 'יצירת סרטונים';
      document.querySelector('#mediaInfo').textContent = 'הממשק מוכן. כדי להפעיל יצירה אמיתית צריך לחבר ספק תמונות או וידאו מתאים.';
    }
  });
});
