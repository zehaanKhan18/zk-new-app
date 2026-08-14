/**
 * ZK AI — ZK Assistant Sidebar Manager
 */

window.Copilot = {
  init() {
    this.bindEvents();
  },

  bindEvents() {
    const sendBtn = document.getElementById('copilot-send-btn');
    const inputField = document.getElementById('copilot-input');
    const toggleBtn = document.getElementById('copilot-toggle-btn');
    const closeBtn = document.getElementById('copilot-close-btn');

    if (sendBtn) {
      sendBtn.addEventListener('click', () => this.handleSendMessage());
    }

    if (inputField) {
      inputField.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') this.handleSendMessage();
      });
    }

    if (toggleBtn) {
      toggleBtn.addEventListener('click', () => this.toggleDrawer());
    }

    if (closeBtn) {
      closeBtn.addEventListener('click', () => this.toggleDrawer(false));
    }

    // Bind quick chip prompts
    document.querySelectorAll('.quick-chip').forEach(chip => {
      chip.addEventListener('click', () => {
        const text = chip.dataset.prompt || chip.textContent;
        if (inputField) inputField.value = text;
        this.handleSendMessage();
      });
    });
  },

  toggleDrawer(forceState) {
    const drawer = document.getElementById('ai-copilot-drawer');
    if (!drawer) return;

    if (typeof forceState === 'boolean') {
      if (forceState) drawer.classList.remove('collapsed');
      else drawer.classList.add('collapsed');
    } else {
      drawer.classList.toggle('collapsed');
    }
  },

  async handleSendMessage() {
    const inputField = document.getElementById('copilot-input');
    if (!inputField) return;

    const message = inputField.value.trim();
    if (!message) return;

    inputField.value = '';
    this.addMessage(message, 'user');

    const loadingMsgId = this.addMessage('⚡ ZK Assistant is processing...', 'ai');

    await new Promise(r => setTimeout(r, 600));

    const lower = message.toLowerCase();
    let reply = `I've processed your request for: "${message}". How else can I assist in your ZK AI workspace?`;
    let targetTab = null;

    if (lower.includes('game') || lower.includes('racer') || lower.includes('web') || lower.includes('app')) {
      reply = `🎮 Switching to **Web & Game Builder** and compiling "${message}" in the live sandbox!`;
      targetTab = 'web-builder';
      if (window.WebBuilderStudio) window.WebBuilderStudio.generateApp(message);
    } else if (lower.includes('ppt') || lower.includes('math') || lower.includes('slide') || lower.includes('calculus')) {
      reply = `📊 Switching to **PPT & 3D Math Studio** and generating your slide deck with 3D math visualizers!`;
      targetTab = 'video-ppt';
      if (window.PPTVideoStudio) window.PPTVideoStudio.generateDeck(message);
    } else if (lower.includes('canva') || lower.includes('poster') || lower.includes('banner') || lower.includes('design')) {
      reply = `🎨 Switching to **AI Canva Studio** and rendering graphic design layers for "${message}"!`;
      targetTab = 'canva-studio';
      if (window.CanvaStudio) window.CanvaStudio.generateGraphicFromPrompt(message);
    } else if (lower.includes('doc') || lower.includes('pdf') || lower.includes('word')) {
      reply = `📄 Switching to **PDF & Word Studio** and drafting document report for "${message}"!`;
      targetTab = 'doc-studio';
      if (window.DocStudio) window.DocStudio.generateAIDoc();
    } else if (lower.includes('api') || lower.includes('endpoint')) {
      reply = `🔌 Switching to **API Creator** and generating route endpoints for "${message}"!`;
      targetTab = 'api-creator';
      if (window.APICreatorStudio) window.APICreatorStudio.generateAPISpec();
    }

    this.updateMessage(loadingMsgId, reply);

    if (targetTab && window.App) {
      window.App.switchTab(targetTab);
    }
  },

  addMessage(text, sender) {
    const container = document.getElementById('chat-messages-container');
    if (!container) return null;

    const msgId = 'msg-' + Date.now();
    const div = document.createElement('div');
    div.className = `msg ${sender}`;
    div.id = msgId;

    const avatarIcon = sender === 'user' ? 'ri-user-3-fill' : 'ri-sparkles-fill';

    div.innerHTML = `
      <div class="msg-avatar"><i class="${avatarIcon}"></i></div>
      <div class="msg-bubble">${text}</div>
    `;

    container.appendChild(div);
    container.scrollTop = container.scrollHeight;
    return msgId;
  },

  updateMessage(msgId, text) {
    const el = document.getElementById(msgId);
    if (!el) return;
    const bubble = el.querySelector('.msg-bubble');
    if (bubble) bubble.innerHTML = text;
  }
};
