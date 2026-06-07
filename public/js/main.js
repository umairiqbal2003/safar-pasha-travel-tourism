function toggleMenu() {
  document.getElementById('navLinks').classList.toggle('show');
}

function toggleChat() {
  const chatBody = document.getElementById('chatBody');
  const chatbot = document.getElementById('chatbotWidget');
  const isOpen = chatBody.style.display === 'block';
  chatBody.style.display = isOpen ? 'none' : 'block';
  if (chatbot) chatbot.classList.toggle('open', !isOpen);
}

window.addEventListener('load', () => {
  setTimeout(() => {
    document.body.classList.add('loaded');
  }, 350);
});

let heroIndex = 0;
const heroSlides = document.querySelectorAll('.hero-slide');
const heroDots = document.querySelectorAll('#heroDots button');

function showHeroSlide(index) {
  if (!heroSlides.length) return;
  heroSlides.forEach(slide => slide.classList.remove('active'));
  heroDots.forEach(dot => dot.classList.remove('active'));
  heroIndex = (index + heroSlides.length) % heroSlides.length;
  heroSlides[heroIndex].classList.add('active');
  if (heroDots[heroIndex]) heroDots[heroIndex].classList.add('active');
}

function changeHeroSlide(step) {
  showHeroSlide(heroIndex + step);
}

function setHeroSlide(index) {
  showHeroSlide(index);
}

if (heroSlides.length) {
  setInterval(() => changeHeroSlide(1), 5500);
}

function scrollDestinations(direction) {
  const carousel = document.getElementById('destinationCarousel');
  if (!carousel) return;
  carousel.scrollBy({ left: direction * 330, behavior: 'smooth' });
}

const revealElements = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) entry.target.classList.add('active');
    });
  }, { threshold: 0.15 });
  revealElements.forEach(element => revealObserver.observe(element));
} else {
  revealElements.forEach(element => element.classList.add('active'));
}

function escapeHtml(text) {
  const div = document.createElement('div');
  div.innerText = text;
  return div.innerHTML;
}

function formatBotReply(text) {
  return escapeHtml(text).replace(/\n/g, '<br>');
}

function addChatMessage(type, text) {
  const messages = document.getElementById('chatMessages');
  const message = document.createElement('p');
  message.className = type;

  if (type === 'bot') {
    message.innerHTML = `<strong>Safar AI:</strong> ${formatBotReply(text)}`;
  } else {
    message.innerHTML = formatBotReply(text);
  }

  messages.appendChild(message);
  messages.scrollTop = messages.scrollHeight;
}

function showTyping() {
  const messages = document.getElementById('chatMessages');
  const typing = document.createElement('p');
  typing.className = 'bot typing';
  typing.id = 'typingIndicator';
  typing.innerHTML = '<span></span><span></span><span></span>';
  messages.appendChild(typing);
  messages.scrollTop = messages.scrollHeight;
}

function hideTyping() {
  const typing = document.getElementById('typingIndicator');
  if (typing) typing.remove();
}

function renderQuickReplies(replies = []) {
  const container = document.getElementById('quickReplies');
  if (!container || !replies.length) return;
  container.innerHTML = replies
    .slice(0, 5)
    .map(reply => `<button type="button" onclick="sendQuickReply('${reply.replace(/'/g, "\\'")}')">${reply}</button>`)
    .join('');
}

async function sendChatMessage(text) {
  const cleanText = text.trim();
  if (!cleanText) return;

  addChatMessage('user', cleanText);
  showTyping();

  try {
    const response = await fetch('/api/chatbot', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: cleanText })
    });

    const data = await response.json();
    hideTyping();
    addChatMessage('bot', data.reply || 'I am here to help you with Safar Pasha travel services.');
    renderQuickReplies(data.quickReplies || []);
  } catch (error) {
    hideTyping();
    addChatMessage('bot', 'I apologize, the assistant is temporarily unavailable. Please try again shortly.');
  }
}

function sendQuickReply(text) {
  const chatBody = document.getElementById('chatBody');
  if (chatBody && chatBody.style.display !== 'block') toggleChat();
  sendChatMessage(text);
}

const chatForm = document.getElementById('chatForm');
if (chatForm) {
  chatForm.addEventListener('submit', function (event) {
    event.preventDefault();
    const input = document.getElementById('chatInput');
    const text = input.value.trim();
    input.value = '';
    sendChatMessage(text);
  });
}
