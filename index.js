/**
 * FatihAI Chatbot Widget
 * AI-powered customer support chatbot for websites
 * https://fatihai.app
 */

class FatihAIChatbot {
  constructor(apiKey, options = {}) {
    if (!apiKey) {
      throw new Error('API key is required. Get yours at https://fatihai.app');
    }

    this.apiKey = apiKey;
    this.baseUrl = options.baseUrl || 'https://fatihai.app/api/v1';
    this.options = {
      position: options.position || 'bottom-right',
      primaryColor: options.primaryColor || '#6366f1',
      title: options.title || 'Chat with AI',
      placeholder: options.placeholder || 'Type your message...',
      welcomeMessage: options.welcomeMessage || 'Hi! How can I help you today?',
      calendlyUrl: options.calendlyUrl || null,
      ...options
    };

    this.messages = [];
    this.isOpen = false;
  }

  /**
   * Send a message to the AI chatbot
   * @param {string} message - User message
   * @returns {Promise<object>} - AI response
   */
  async sendMessage(message) {
    const response = await fetch(`${this.baseUrl}/chat`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-API-Key': this.apiKey
      },
      body: JSON.stringify({
        message,
        history: this.messages.slice(-10)
      })
    });

    if (!response.ok) {
      throw new Error(`Chat API error: ${response.status}`);
    }

    const data = await response.json();

    this.messages.push({ role: 'user', content: message });
    this.messages.push({ role: 'assistant', content: data.response });

    return data;
  }

  /**
   * Initialize and render the chat widget on the page
   */
  render() {
    if (typeof document === 'undefined') {
      console.warn('FatihAI Chatbot: document not available (server-side)');
      return;
    }

    const widget = document.createElement('div');
    widget.id = 'fatihai-chatbot-widget';
    widget.innerHTML = this._getWidgetHTML();
    document.body.appendChild(widget);

    this._attachStyles();
    this._attachEventListeners();

    return this;
  }

  /**
   * Open the chat widget
   */
  open() {
    const container = document.getElementById('fatihai-chat-container');
    if (container) {
      container.style.display = 'flex';
      this.isOpen = true;
    }
  }

  /**
   * Close the chat widget
   */
  close() {
    const container = document.getElementById('fatihai-chat-container');
    if (container) {
      container.style.display = 'none';
      this.isOpen = false;
    }
  }

  /**
   * Toggle the chat widget
   */
  toggle() {
    if (this.isOpen) {
      this.close();
    } else {
      this.open();
    }
  }

  /**
   * Clear chat history
   */
  clearHistory() {
    this.messages = [];
    const messagesContainer = document.getElementById('fatihai-chat-messages');
    if (messagesContainer) {
      messagesContainer.innerHTML = `<div class="fatihai-message assistant">${this.options.welcomeMessage}</div>`;
    }
  }

  _getWidgetHTML() {
    const pos = this.options.position;
    const posStyle = pos === 'bottom-left' ? 'left: 20px;' : 'right: 20px;';

    return `
      <div id="fatihai-chat-container" style="display: none; ${posStyle}">
        <div class="fatihai-chat-header">
          <span>${this.options.title}</span>
          <button id="fatihai-close-btn">&times;</button>
        </div>
        <div id="fatihai-chat-messages">
          <div class="fatihai-message assistant">${this.options.welcomeMessage}</div>
        </div>
        <div class="fatihai-chat-input">
          <input type="text" id="fatihai-input" placeholder="${this.options.placeholder}" />
          <button id="fatihai-send-btn">Send</button>
        </div>
        ${this.options.calendlyUrl ? `<a href="${this.options.calendlyUrl}" target="_blank" class="fatihai-calendly-btn">Schedule a Call</a>` : ''}
      </div>
      <button id="fatihai-chat-button" style="${posStyle}">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="white">
          <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z"/>
        </svg>
      </button>
    `;
  }

  _attachStyles() {
    const style = document.createElement('style');
    style.textContent = `
      #fatihai-chat-container {
        position: fixed;
        bottom: 80px;
        width: 350px;
        height: 500px;
        background: white;
        border-radius: 12px;
        box-shadow: 0 5px 40px rgba(0,0,0,0.16);
        flex-direction: column;
        z-index: 10000;
        font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      }
      .fatihai-chat-header {
        background: ${this.options.primaryColor};
        color: white;
        padding: 15px;
        border-radius: 12px 12px 0 0;
        display: flex;
        justify-content: space-between;
        align-items: center;
        font-weight: 600;
      }
      #fatihai-close-btn {
        background: none;
        border: none;
        color: white;
        font-size: 24px;
        cursor: pointer;
      }
      #fatihai-chat-messages {
        flex: 1;
        overflow-y: auto;
        padding: 15px;
      }
      .fatihai-message {
        margin-bottom: 10px;
        padding: 10px 14px;
        border-radius: 18px;
        max-width: 80%;
        line-height: 1.4;
      }
      .fatihai-message.user {
        background: ${this.options.primaryColor};
        color: white;
        margin-left: auto;
      }
      .fatihai-message.assistant {
        background: #f1f1f1;
        color: #333;
      }
      .fatihai-chat-input {
        display: flex;
        padding: 10px;
        border-top: 1px solid #eee;
      }
      #fatihai-input {
        flex: 1;
        padding: 10px;
        border: 1px solid #ddd;
        border-radius: 20px;
        outline: none;
      }
      #fatihai-send-btn {
        background: ${this.options.primaryColor};
        color: white;
        border: none;
        padding: 10px 20px;
        border-radius: 20px;
        margin-left: 8px;
        cursor: pointer;
      }
      .fatihai-calendly-btn {
        display: block;
        text-align: center;
        padding: 10px;
        background: #10b981;
        color: white;
        text-decoration: none;
        border-radius: 0 0 12px 12px;
      }
      #fatihai-chat-button {
        position: fixed;
        bottom: 20px;
        width: 56px;
        height: 56px;
        border-radius: 50%;
        background: ${this.options.primaryColor};
        border: none;
        cursor: pointer;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        z-index: 10000;
        display: flex;
        align-items: center;
        justify-content: center;
      }
    `;
    document.head.appendChild(style);
  }

  _attachEventListeners() {
    const chatButton = document.getElementById('fatihai-chat-button');
    const closeBtn = document.getElementById('fatihai-close-btn');
    const sendBtn = document.getElementById('fatihai-send-btn');
    const input = document.getElementById('fatihai-input');

    chatButton.addEventListener('click', () => this.toggle());
    closeBtn.addEventListener('click', () => this.close());
    sendBtn.addEventListener('click', () => this._handleSend());
    input.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') this._handleSend();
    });
  }

  async _handleSend() {
    const input = document.getElementById('fatihai-input');
    const message = input.value.trim();
    if (!message) return;

    const messagesContainer = document.getElementById('fatihai-chat-messages');
    messagesContainer.innerHTML += `<div class="fatihai-message user">${message}</div>`;
    input.value = '';

    try {
      const response = await this.sendMessage(message);
      messagesContainer.innerHTML += `<div class="fatihai-message assistant">${response.response}</div>`;
    } catch (error) {
      messagesContainer.innerHTML += `<div class="fatihai-message assistant">Sorry, something went wrong. Please try again.</div>`;
    }

    messagesContainer.scrollTop = messagesContainer.scrollHeight;
  }
}

// Browser global
if (typeof window !== 'undefined') {
  window.FatihAIChatbot = FatihAIChatbot;
}

// CommonJS export
module.exports = FatihAIChatbot;
