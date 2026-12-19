const form = document.querySelector('#chatForm');
const input = document.querySelector('#message');
const messagesEl = document.querySelector('#messages');
const statusLine = document.querySelector('#status');
const send = document.querySelector('.send');
const history = [];

function addBubble(role, text) {
  const item = document.createElement('div');
  item.className = `bubble ${role}`;
  const label = document.createElement('b');
  label.textContent = role === 'ai' ? 'KING AI' : 'אתה';
  const body = document.createElement('p');
  body.textContent = text;
  item.append(label, body);
  messagesEl.append(item);
  messagesEl.scrollTop = messagesEl.scrollHeight;
}

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  const message = input.value.trim();
  if (!message) return;
  history.push({ role: 'user', content: message });
  addBubble('user', message);
  input.value = '';
  send.disabled = true;
  statusLine.textContent = 'KING AI חושב...';
  try {
    const response = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ messages: history })
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || 'הבקשה נכשלה');
    history.push({ role: 'assistant', content: data.answer });
    addBubble('ai', data.answer);
    statusLine.textContent = 'KING AI מחובר ומוכן לשאלות.';
  } catch (error) {
    history.pop();
    addBubble('ai', `לא הצלחתי להתחבר: ${error.message}`);
    statusLine.textContent = 'צריך לבדוק את הגדרות השרת.';
  } finally {
    send.disabled = false;
    input.focus();
  }
});
