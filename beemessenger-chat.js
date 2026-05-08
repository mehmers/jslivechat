(function (window) {
  // ----------------------------------------------------------------------
  // 1. STYLES (Inlined from LiveChat.css)
  // ----------------------------------------------------------------------
  const styles = `
    /* LiveChat Widget Styles */
    .lc-container {
      position: fixed;
      z-index: 9999;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, sans-serif;
      box-sizing: border-box;
    }
    
    .lc-container * {
      box-sizing: border-box;
    }
    
    .lc-position-bottom-right {
      bottom: 20px;
      right: 20px;
    }
    
    .lc-position-bottom-left {
      bottom: 20px;
      left: 20px;
    }
    
    /* Toggle Button */
    .lc-toggle-btn {
      width: 60px;
      height: 60px;
      border-radius: 50%;
      border: none;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      color: white;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
      transition: transform 0.2s, box-shadow 0.2s;
    }
    
    .lc-toggle-btn:hover {
      transform: scale(1.05);
      box-shadow: 0 6px 16px rgba(0, 0, 0, 0.2);
    }
    
    /* Chat Window */
    .lc-window {
      position: absolute;
      bottom: 70px;
      right: 0;
      width: 360px;
      max-height: 500px;
      background: white;
      border-radius: 16px;
      box-shadow: 0 8px 32px rgba(0, 0, 0, 0.15);
      display: flex;
      flex-direction: column;
      overflow: hidden;
      animation: lc-slide-up 0.3s ease;
      opacity: 0;
      pointer-events: none;
      transform: translateY(20px);
      transition: opacity 0.3s, transform 0.3s;
    }

    .lc-window.open {
        opacity: 1;
        pointer-events: auto;
        transform: translateY(0);
    }
    
    @keyframes lc-slide-up {
      from {
        opacity: 0;
        transform: translateY(20px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }
    
    .lc-position-bottom-left .lc-window {
      right: auto;
      left: 0;
    }
    
    /* Header */
    .lc-header {
      padding: 16px 20px;
      color: white;
      display: flex;
      align-items: center;
      justify-content: space-between;
    }
    
    .lc-header-info h4 {
      margin: 0;
      font-size: 16px;
      font-weight: 600;
      color: white;
    }
    
    .lc-header-info p {
      margin: 4px 0 0;
      font-size: 12px;
      opacity: 0.9;
      color: white;
    }
    
    .lc-header-actions {
      display: flex;
      align-items: center;
      gap: 8px;
    }
    
    .lc-reset-btn {
      background: none;
      border: none;
      color: white;
      cursor: pointer;
      padding: 4px;
      opacity: 0.8;
      transition: opacity 0.2s;
      border-radius: 4px;
    }
    
    .lc-reset-btn:hover {
      opacity: 1;
      background: rgba(255, 255, 255, 0.1);
    }
    
    .lc-close-btn {
      background: none;
      border: none;
      color: white;
      cursor: pointer;
      padding: 4px;
      opacity: 0.8;
      transition: opacity 0.2s;
    }
    
    .lc-close-btn:hover {
      opacity: 1;
    }
    
    /* Body */
    .lc-body {
      flex: 1;
      overflow-y: auto;
      padding: 16px;
      background: #f8f9fa;
      height: 350px;
    }
    
    /* Registration Form */
    .lc-registration-form {
      background: white;
      padding: 24px;
      border-radius: 12px;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
    }
    
    .lc-form-title {
      margin: 0 0 8px;
      font-size: 18px;
      font-weight: 600;
      color: #1a1a1a;
    }
    
    .lc-form-subtitle {
      margin: 0 0 20px;
      font-size: 14px;
      color: #666;
    }
    
    .lc-form-group {
      margin-bottom: 16px;
    }
    
    .lc-form-group label {
      display: block;
      margin-bottom: 6px;
      font-size: 13px;
      font-weight: 500;
      color: #333;
    }
    
    .lc-form-group input {
      width: 100%;
      padding: 10px 12px;
      border: 1px solid #ddd;
      border-radius: 8px;
      font-size: 14px;
      transition: border-color 0.2s;
      box-sizing: border-box;
    }
    
    .lc-form-group input:focus {
      outline: none;
      border-color: #3B82F6;
    }
    
    .lc-form-group input:disabled {
      background: #f5f5f5;
    }
    
    .lc-error {
      display: block;
      margin-top: 4px;
      font-size: 12px;
      color: #dc2626;
    }
    
    .lc-submit-btn {
      width: 100%;
      padding: 12px;
      border: none;
      border-radius: 8px;
      color: white;
      font-size: 14px;
      font-weight: 500;
      cursor: pointer;
      transition: opacity 0.2s;
    }
    
    .lc-submit-btn:hover:not(:disabled) {
      opacity: 0.9;
    }
    
    .lc-submit-btn:disabled {
      opacity: 0.6;
      cursor: not-allowed;
    }
    
    /* Messages */
    .lc-messages {
      display: flex;
      flex-direction: column;
      gap: 8px;
      min-height: 150px;
    }
    
    .lc-message {
      display: flex;
    }
    
    .lc-message-user {
      justify-content: flex-end;
    }
    
    .lc-message-bot {
      justify-content: flex-start;
    }
    
    .lc-message-bubble {
      max-width: 80%;
      padding: 10px 14px;
      border-radius: 16px;
      position: relative;
    }
    
    .lc-message-user .lc-message-bubble {
      background: #3B82F6; /* Will be overridden by inline style */
      color: white;
      border-bottom-right-radius: 4px;
    }
    
    .lc-message-bot .lc-message-bubble {
      background: white;
      color: #1a1a1a;
      border-bottom-left-radius: 4px;
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
    }
    
    .lc-message-bubble p {
      margin: 0;
      font-size: 14px;
      line-height: 1.4;
      white-space: pre-wrap;
      word-break: break-word;
    }
    
    .lc-message-time {
      display: block;
      font-size: 10px;
      opacity: 0.7;
      margin-top: 4px;
      text-align: right;
    }
    
    .lc-agent-badge {
      display: inline-block;
      font-size: 10px;
      background: #10b981;
      color: white;
      padding: 2px 6px;
      border-radius: 4px;
      margin-bottom: 4px;
    }
    
    .lc-message-file {
      margin-top: 6px;
      font-size: 12px;
      opacity: 0.8;
    }
    
    /* Typing Indicator */
    .lc-typing {
      display: flex;
      gap: 4px;
      padding: 12px 16px;
      background: white;
      border-radius: 16px;
      width: fit-content;
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
    }
    
    .lc-typing span {
      width: 8px;
      height: 8px;
      background: #999;
      border-radius: 50%;
      animation: lc-bounce 1.4s infinite ease-in-out both;
    }
    
    .lc-typing span:nth-child(1) {
      animation-delay: -0.32s;
    }
    
    .lc-typing span:nth-child(2) {
      animation-delay: -0.16s;
    }
    
    @keyframes lc-bounce {
      0%, 80%, 100% {
        transform: scale(0);
      }
      40% {
        transform: scale(1);
      }
    }
    
    /* Options */
    .lc-options {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      padding: 4px 0 0 0;
      margin-top: -4px;
    }
    
    .lc-option-btn {
      padding: 8px 16px;
      background: white;
      border: 1px solid #ddd;
      border-radius: 20px;
      font-size: 13px;
      cursor: pointer;
      transition: all 0.2s;
    }
    
    .lc-option-btn:hover:not(:disabled) {
      background: #f0f0f0;
      border-color: #bbb;
    }
    
    .lc-option-btn:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }
    
    /* Error Banner */
    .lc-error-banner {
      background: #fef2f2;
      color: #dc2626;
      padding: 10px 14px;
      border-radius: 8px;
      font-size: 13px;
      margin-top: 8px;
      cursor: pointer;
    }
    
    /* Connection Error View */
    .lc-connection-error-view {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      height: 100%;
      text-align: center;
      padding: 20px;
      color: #71717a;
    }
    
    .lc-connection-error-view h4 {
      margin: 0 0 8px 0;
      color: #18181b;
    }
    
    .lc-connection-error-view p {
      font-size: 14px;
      margin: 0;
    }
    
    .lc-connection-error-view .lc-error-detail {
      font-size: 12px;
      margin-top: 8px;
      opacity: 0.8;
      background-color: #f4f4f5;
      padding: 8px;
      border-radius: 4px;
      width: 100%;
    }
    
    .lc-connection-error-view button {
      margin-top: 20px;
      padding: 8px 16px;
      border: 1px solid #e4e4e7;
      border-radius: 6px;
      background: white;
      cursor: pointer;
      font-size: 13px;
    }
    
    /* Ended Banner */
    .lc-ended-banner {
      background: #f0fdf4;
      color: #16a34a;
      padding: 10px 14px;
      border-radius: 8px;
      font-size: 13px;
      margin-top: 8px;
      text-align: center;
    }
    
    /* Input Area */
    .lc-input-area {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 12px 16px;
      background: white;
      border-top: 1px solid #eee;
    }
    
    .lc-attach-btn {
      background: none;
      border: none;
      color: #666;
      cursor: pointer;
      padding: 8px;
      border-radius: 8px;
      transition: background 0.2s;
    }
    
    .lc-attach-btn:hover:not(:disabled) {
      background: #f0f0f0;
    }
    
    .lc-attach-btn:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }
    
    .lc-input {
      flex: 1;
      padding: 10px 14px;
      border: 1px solid #ddd;
      border-radius: 24px;
      font-size: 14px;
      outline: none;
      transition: border-color 0.2s;
    }
    
    .lc-input:focus {
      border-color: #3B82F6;
    }
    
    .lc-input:disabled {
      background: #f5f5f5;
    }
    
    .lc-send-btn {
      width: 40px;
      height: 40px;
      border: none;
      border-radius: 50%;
      color: white;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: opacity 0.2s;
    }
    
    .lc-send-btn:hover:not(:disabled) {
      opacity: 0.9;
    }
    
    .lc-send-btn:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }
    
    /* Mobile Overlay */
    .lc-overlay {
      display: none;
    }
    
    @media (max-width: 480px) {
      .lc-overlay {
        display: block;
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: rgba(0, 0, 0, 0.5);
        z-index: -1;
      }
    }
    
    /* Tablet */
    @media (max-width: 768px) {
      .lc-window {
        width: 320px;
        max-height: 450px;
      }
    
      .lc-body {
        height: 280px;
      }
    }
    
    /* Responsive */
    @media (max-width: 480px) {
      .lc-container {
        bottom: 10px;
        right: 10px;
      }
    
      .lc-position-bottom-left {
        left: 10px;
        right: auto;
      }
    
      .lc-toggle-btn {
        width: 50px;
        height: 50px;
      }
    
      .lc-window {
        position: fixed;
        top: 10px;
        left: 10px;
        right: 10px;
        bottom: 70px;
        width: auto;
        max-height: none;
        border-radius: 12px;
      }
    
      .lc-position-bottom-left .lc-window,
      .lc-position-bottom-right .lc-window {
        left: 10px;
        right: 10px;
      }
    
      .lc-header {
        padding: 12px 16px;
      }
    
      .lc-header-info h4 {
        font-size: 14px;
      }
    
      .lc-header-info p {
        font-size: 11px;
      }
    
      .lc-body {
        padding: 12px;
        height: auto;
        flex: 1;
      }
    
      .lc-registration-form {
        padding: 16px;
        max-height: 100%;
        overflow-y: auto;
      }
    
      .lc-form-title {
        font-size: 16px;
      }
    
      .lc-form-subtitle {
        font-size: 13px;
        margin-bottom: 16px;
      }
    
      .lc-form-group {
        margin-bottom: 12px;
      }
    
      .lc-form-group label {
        font-size: 12px;
        margin-bottom: 4px;
      }
    
      .lc-form-group input {
        padding: 8px 10px;
        font-size: 14px;
      }
    
      .lc-submit-btn {
        padding: 10px;
        font-size: 13px;
      }
    
      .lc-message-bubble {
        max-width: 85%;
        padding: 8px 12px;
      }
    
      .lc-message-bubble p {
        font-size: 13px;
      }
    
      .lc-input-area {
        padding: 10px 12px;
        gap: 6px;
      }
    
      .lc-input {
        padding: 8px 12px;
        font-size: 14px;
      }
    
      .lc-send-btn {
        width: 36px;
        height: 36px;
      }
    
      .lc-options {
        gap: 6px;
        padding: 6px 0 0 0;
        margin-top: -2px;
      }
    
      .lc-option-btn {
        padding: 6px 12px;
        font-size: 12px;
      }
    }
    `;

  // ----------------------------------------------------------------------
  // 2. ICONS (SVG Strings)
  // ----------------------------------------------------------------------
  const Icons = {
    chat: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" /></svg>',
    close: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>',
    send: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="22" y1="2" x2="11" y2="13" /><polygon points="22 2 15 22 11 13 2 9 22 2" /></svg>',
    attach: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48" /></svg>',
    refresh: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="23 4 23 10 17 10" /><polyline points="1 20 1 14 7 14" /><path d="M20.49 9A9 9 0 0 0 5.64 5.64L1 10m22 4l-4.64 4.36A9 9 0 0 1 3.51 15" /></svg>',
    warning: '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>'
  };

  // ----------------------------------------------------------------------
  // 3. API CLIENT
  // ----------------------------------------------------------------------
  class LiveChatAPI {
    constructor(config) {
      this.baseUrl = config.apiUrl;
      this.token = config.token;
    }

    async request(endpoint, options = {}) {
      const url = `${this.baseUrl}${endpoint}`;
      const headers = {
        'X-LiveChat-Token': this.token,
        ...options.headers,
      };

      // Don't set Content-Type for FormData
      if (!(options.body instanceof FormData)) {
        headers['Content-Type'] = 'application/json';
      }

      const response = await fetch(url, {
        ...options,
        headers,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'API request failed');
      }

      return data;
    }

    async getConfig() {
      return this.request('/livechat/config');
    }

    async initSession(userData) {
      return this.request('/livechat/init', {
        method: 'POST',
        body: JSON.stringify(userData),
      });
    }

    async sendMessage(externalUserId, message, object = null) {
      const body = {
        external_user_id: externalUserId,
        message,
      };

      if (object) {
        body.object = object;
      }

      return this.request('/livechat/message', {
        method: 'POST',
        body: JSON.stringify(body),
      });
    }

    async sendFile(externalUserId, file, message = '') {
      const formData = new FormData();
      formData.append('external_user_id', externalUserId);
      formData.append('file', file);
      if (message) {
        formData.append('message', message);
      }

      return this.request('/livechat/message', {
        method: 'POST',
        body: formData,
      });
    }

    async getHistory(externalUserId) {
      return this.request(`/livechat/history/${externalUserId}`);
    }
  }

  // ----------------------------------------------------------------------
  // 4. MAIN WIDGET CLASS
  // ----------------------------------------------------------------------
  class BeeMessengerChat {
    constructor(config = {}) {
      this.config = {
        apiUrl: '',
        token: '',
        position: 'bottom-right',
        primaryColor: '#3B82F6',
        title: 'Canlı Destek',
        subtitle: 'Size nasıl yardımcı olabiliriz?',
        placeholder: 'Mesajınızı yazın...',
        welcomeMessage: 'Merhaba! Size nasıl yardımcı olabilirim?',
        ...config
      };

      // State
      this.isOpen = false;
      this.isLoading = false;
      this.messages = [];
      this.user = null;
      this.sessionId = null;
      this.isInitialized = false;
      this.hasEnded = false;
      this.isLiveAgentMode = false;
      this.currentOptions = [];
      this.currentInputType = 'text';
      this.error = null;
      this.connectionError = null; // New connection error state
      this.widgetConfig = null;

      this.api = null;
      this.pollingInterval = null;
      this.ws = null;
      this.wsReconnectTimeout = null;
      this.wsClosed = false;
      this.seenIds = new Set();
      this.elements = {}; // DOM elements cache

      // Storage Keys
      this.storageKey = `livechat_${this.config.token}`;
      this.userKey = `${this.storageKey}_user`;
      this.sessionKey = `${this.storageKey}_session`;

      // Bind methods
      this.toggle = this.toggle.bind(this);
      this.close = this.close.bind(this);
      this.handleSend = this.handleSend.bind(this);
      this.handleFileSelect = this.handleFileSelect.bind(this);
      this.handleRegistration = this.handleRegistration.bind(this);
      this.resetChat = this.resetChat.bind(this);

      this.init();
    }

    init() {
      // Inject Styles
      const styleEl = document.createElement('style');
      styleEl.innerHTML = styles;
      document.head.appendChild(styleEl);

      // Initialize API
      if (this.config.apiUrl && this.config.token) {
        this.api = new LiveChatAPI({
          apiUrl: this.config.apiUrl,
          token: this.config.token
        });

        // Fetch config
        this.api.getConfig()
          .then(data => {
            this.widgetConfig = data.config;
            this.render(); // Re-render to apply title/color from config
          })
          .catch(err => {
            console.error('Failed to load widget config:', err);
            this.connectionError = err.message || 'Konfigürasyon yüklenemedi. Apiye bağlanılamıyor.';
            this.render();
          });
      }

      // Restore session
      this.restoreSession();

      // Create DOM
      this.createDOM();
      this.attachEvents();
      this.render();

      // Initial render might need scrolling if messages exist
      if (this.messages.length > 0) {
        setTimeout(() => this.scrollToBottom(), 100);
      }
    }

    restoreSession() {
      try {
        const savedUser = localStorage.getItem(this.userKey);
        const savedSession = localStorage.getItem(this.sessionKey);

        if (savedUser) {
          this.user = JSON.parse(savedUser);
          this.isInitialized = true;

          if (savedSession) {
            const sessionData = JSON.parse(savedSession);
            this.sessionId = sessionData.sessionId;
            this.isLiveAgentMode = sessionData.isLiveAgentMode || false;
            this.currentOptions = sessionData.currentOptions || [];
            this.currentInputType = sessionData.currentInputType || 'text';
          }

          // Load history
          if (this.api && this.user.id) {
            this.api.getHistory(this.user.id).then(data => {
              if (data.messages) {
                this.messages = data.messages;
                this.sessionId = data.session_id;
                this.isLiveAgentMode = data.is_live_agent_mode || false;
                this.currentOptions = data.current_options || [];
                this.currentInputType = data.current_input_type || 'text';
                this.render();
                this.scrollToBottom();
                this.startPolling();
                this.startWebSocket();
              }
            }).catch(e => console.error(e));
          }
        }
      } catch (err) {
        console.error('Failed to restore session:', err);
      }
    }

    saveSession() {
      if (this.user) {
        localStorage.setItem(this.userKey, JSON.stringify(this.user));
      }
      if (this.sessionId) {
        localStorage.setItem(this.sessionKey, JSON.stringify({
          sessionId: this.sessionId,
          isLiveAgentMode: this.isLiveAgentMode,
          currentOptions: this.currentOptions,
          currentInputType: this.currentInputType
        }));
      }
    }

    startPolling() {
      if (this.pollingInterval) clearInterval(this.pollingInterval);

      // Fallback polling — WS yoksa veya kopuksa çalışır (8sn)
      this.pollingInterval = setInterval(async () => {
        if (this.isLiveAgentMode && this.user && this.user.id) {
          try {
            const data = await this.api.getHistory(this.user.id);
            if (data.messages && data.messages.length > this.messages.length) {
              data.messages.forEach((m) => this.seenIds.add(m.id));
              this.messages = data.messages;
              this.renderMessages();
              this.scrollToBottom();
            }
          } catch (err) {
            console.error('Polling error:', err);
          }
        }
      }, 8000);
    }

    startWebSocket() {
      if (this.ws) return;
      if (!this.user || !this.user.id || !this.config.apiUrl || !this.config.token) return;

      // http(s)://host[:port]  →  ws(s)://host[:port]/livechat
      // (Backend WS HTTP ile AYNI portta /livechat path'inde.) Override icin config.wsUrl.
      let wsUrl;
      try {
        if (this.config.wsUrl) {
          wsUrl = this.config.wsUrl;
        } else {
          const u = new URL(this.config.apiUrl);
          const proto = u.protocol === 'https:' ? 'wss:' : 'ws:';
          const portPart = this.config.wsPort ? `:${this.config.wsPort}` : (u.port ? `:${u.port}` : '');
          wsUrl = `${proto}//${u.hostname}${portPart}/livechat`;
        }
      } catch (e) { return; }

      this.wsClosed = false;
      const connect = () => {
        if (this.wsClosed) return;
        let ws;
        try { ws = new WebSocket(wsUrl); } catch (e) { return; }
        this.ws = ws;

        ws.onopen = () => {
          ws.send(JSON.stringify({
            command: 'livechat:join',
            token: this.config.token,
            external_user_id: this.user.id,
          }));
        };

        ws.onmessage = (ev) => {
          let data;
          try { data = JSON.parse(ev.data); } catch (e) { return; }
          if (data.type === 'livechat:message' && data.message) {
            const msg = data.message;
            if (this.seenIds.has(msg.id)) return;
            this.seenIds.add(msg.id);
            if (this.messages.some((m) => m.id === msg.id)) return;
            this.messages.push(msg);
            this.renderMessages();
            this.scrollToBottom();
          } else if (data.type === 'livechat:mode') {
            this.isLiveAgentMode = data.mode === 'live_agent';
          }
        };

        ws.onclose = () => {
          this.ws = null;
          if (this.wsClosed) return;
          this.wsReconnectTimeout = setTimeout(connect, 2000);
        };
        ws.onerror = () => { try { ws.close(); } catch (e) {} };
      };
      connect();
    }

    stopWebSocket() {
      this.wsClosed = true;
      if (this.wsReconnectTimeout) clearTimeout(this.wsReconnectTimeout);
      if (this.ws) { try { this.ws.close(); } catch (e) {} this.ws = null; }
    }

    createDOM() {
      const container = document.createElement('div');
      container.className = `lc-container lc-position-${this.config.position}`;

      container.innerHTML = `
                <div class="lc-overlay"></div>
                <div class="lc-window">
                    <div class="lc-header">
                        <div class="lc-header-info">
                            <h4 id="lc-header-title"></h4>
                            <p id="lc-header-subtitle"></p>
                        </div>
                        <div class="lc-header-actions">
                            <button class="lc-reset-btn" title="Yeni Sohbet">${Icons.refresh}</button>
                            <button class="lc-close-btn">${Icons.close}</button>
                        </div>
                    </div>
                    <div class="lc-body">
                        <div class="lc-error-banner" style="display:none"></div>
                        <div class="lc-content"></div>
                    </div>
                    <div class="lc-input-area" style="display:none">
                        <input type="file" id="lc-file-input" accept="image/jpeg,image/png" style="display:none">
                        <button class="lc-attach-btn" title="Dosya ekle">${Icons.attach}</button>
                        <input type="text" class="lc-input" placeholder="">
                        <button class="lc-send-btn">${Icons.send}</button>
                    </div>
                </div>
                <button class="lc-toggle-btn">${Icons.chat}</button>
            `;

      document.body.appendChild(container);

      this.elements = {
        container,
        window: container.querySelector('.lc-window'),
        toggleBtn: container.querySelector('.lc-toggle-btn'),
        chatIcon: Icons.chat,
        closeIcon: Icons.close,
        headerTitle: container.querySelector('#lc-header-title'),
        headerSubtitle: container.querySelector('#lc-header-subtitle'),
        header: container.querySelector('.lc-header'),
        resetBtn: container.querySelector('.lc-reset-btn'),
        closeBtn: container.querySelector('.lc-close-btn'),
        overlay: container.querySelector('.lc-overlay'),
        body: container.querySelector('.lc-body'),
        content: container.querySelector('.lc-content'),
        errorBanner: container.querySelector('.lc-error-banner'),
        inputArea: container.querySelector('.lc-input-area'),
        fileInput: container.querySelector('#lc-file-input'),
        attachBtn: container.querySelector('.lc-attach-btn'),
        input: container.querySelector('.lc-input'),
        sendBtn: container.querySelector('.lc-send-btn')
      };
    }

    attachEvents() {
      const el = this.elements;

      el.toggleBtn.addEventListener('click', this.toggle);
      el.closeBtn.addEventListener('click', () => this.isOpen && this.toggle());
      el.overlay.addEventListener('click', () => this.isOpen && this.toggle());

      el.resetBtn.addEventListener('click', this.resetChat);

      el.sendBtn.addEventListener('click', this.handleSend);
      el.input.addEventListener('keypress', (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
          e.preventDefault();
          this.handleSend();
        }
      });

      el.attachBtn.addEventListener('click', () => el.fileInput.click());
      el.fileInput.addEventListener('change', this.handleFileSelect);

      el.errorBanner.addEventListener('click', () => {
        this.error = null;
        this.renderError();
      });
    }

    toggle() {
      this.isOpen = !this.isOpen;
      const el = this.elements;

      if (this.isOpen) {
        el.window.classList.add('open');
        el.toggleBtn.innerHTML = Icons.close;
        setTimeout(() => this.scrollToBottom(), 100);
      } else {
        el.window.classList.remove('open');
        if (this.connectionError) {
          el.toggleBtn.innerHTML = Icons.warning; // Ensure warning icon is back on close if error persists
        } else {
          el.toggleBtn.innerHTML = Icons.chat;
        }
      }
    }

    close() {
      if (this.isOpen) this.toggle();
    }

    updateConfig() {
      const effectiveTitle = this.widgetConfig?.firm_name || this.config.title;
      const effectiveColor = this.widgetConfig?.settings?.primaryColor || this.config.primaryColor;

      this.elements.headerTitle.textContent = effectiveTitle;
      this.elements.headerSubtitle.textContent = this.isLiveAgentMode
        ? 'Canlı temsilci ile görüşüyorsunuz'
        : this.config.subtitle;

      this.elements.header.style.backgroundColor = effectiveColor;

      // Toggle Button Color
      if (this.connectionError) {
        this.elements.toggleBtn.style.backgroundColor = '#EAB308'; // Yellow for warning
      } else {
        this.elements.toggleBtn.style.backgroundColor = effectiveColor;
      }

      this.elements.sendBtn.style.backgroundColor = effectiveColor;

      // Update user bubbles
      const userBubbles = this.elements.content.querySelectorAll('.lc-message-user .lc-message-bubble');
      userBubbles.forEach(b => b.style.backgroundColor = effectiveColor);
    }

    render() {
      this.updateConfig();
      this.renderError();

      // Connection Error Handling
      if (this.connectionError) {
        this.elements.toggleBtn.innerHTML = this.isOpen ? Icons.close : Icons.warning;
        this.elements.content.innerHTML = `
                    <div class="lc-connection-error-view">
                        <div style="color: #EAB308; margin-bottom: 16px;">${Icons.warning.replace('width="28"', 'width="48"').replace('height="28"', 'height="48"')}</div>
                        <h4>Bağlantı Hatası</h4>
                        <p>BeeMessenger API'sine bağlanamadı.</p>
                        <div class="lc-error-detail">${this.connectionError}</div>
                        <button onclick="window.location.reload()">Sayfayı Yenile</button>
                    </div>
                `;
        this.elements.inputArea.style.display = 'none';
        this.elements.resetBtn.style.display = 'none';
        return;
      } else {
        // If not open, ensure chat icon (unless error happened previously and cleared? Unlikely in this flow)
        if (!this.isOpen) this.elements.toggleBtn.innerHTML = Icons.chat;
      }

      if (!this.isInitialized) {
        this.renderRegistrationForm();
        this.elements.inputArea.style.display = 'none';
        this.elements.resetBtn.style.display = 'none';
      } else {
        this.renderMessages();
        this.elements.resetBtn.style.display = 'block';

        if (this.hasEnded) {
          this.elements.inputArea.style.display = 'none';
        } else {
          this.elements.inputArea.style.display = 'flex';
          this.elements.input.placeholder = this.currentInputType === 'file' ? 'Dosya yükleyin...' : this.config.placeholder;
          this.elements.input.disabled = this.isLoading || this.currentInputType === 'file';
          this.elements.sendBtn.disabled = this.isLoading;
          this.elements.attachBtn.disabled = this.isLoading;
        }
      }
    }

    renderError() {
      const el = this.elements.errorBanner;
      if (this.error) {
        el.textContent = this.error;
        el.style.display = 'block';
      } else {
        el.style.display = 'none';
      }
    }

    renderRegistrationForm() {
      const effectiveColor = this.widgetConfig?.settings?.primaryColor || this.config.primaryColor;

      this.elements.content.innerHTML = `
                <form class="lc-registration-form">
                    <h3 class="lc-form-title">Sohbete Başla</h3>
                    <p class="lc-form-subtitle">Lütfen bilgilerinizi girin</p>
                    
                    <div class="lc-form-group">
                        <label>Ad Soyad *</label>
                        <input type="text" name="name" placeholder="Adınız Soyadınız">
                    </div>
                    
                    <div class="lc-form-group">
                        <label>Telefon *</label>
                        <input type="tel" name="phone" placeholder="5XX XXX XX XX">
                    </div>
                    
                    <div class="lc-form-group">
                        <label>E-posta (Opsiyonel)</label>
                        <input type="email" name="email" placeholder="ornek@email.com">
                    </div>
                    
                    <button type="submit" class="lc-submit-btn" style="background-color: ${effectiveColor}">
                        ${this.isLoading ? 'Yükleniyor...' : 'Sohbete Başla'}
                    </button>
                    <div id="lc-reg-error" class="lc-error"></div>
                </form>
            `;

      const form = this.elements.content.querySelector('form');
      form.addEventListener('submit', this.handleRegistration);
    }

    async handleRegistration(e) {
      e.preventDefault();
      if (this.isLoading) return;

      const form = e.target;
      const data = {
        name: form.name.value.trim(),
        phone: form.phone.value.trim(),
        email: form.email.value.trim()
      };

      const errorEl = form.querySelector('#lc-reg-error');
      errorEl.textContent = '';

      if (!data.name) {
        errorEl.textContent = 'Ad Soyad zorunludur';
        return;
      }
      if (!data.phone) {
        errorEl.textContent = 'Telefon zorunludur';
        return;
      }

      this.isLoading = true;
      this.render(); // Re-render to show loading state

      try {
        const res = await this.api.initSession(data);
        this.user = res.user;
        this.isInitialized = true;

        // Load history if exists
        const history = await this.api.getHistory(res.external_user_id);
        if (history.messages && history.messages.length > 0) {
          this.messages = history.messages;
          this.sessionId = history.session_id;
          this.isLiveAgentMode = history.is_live_agent_mode;
          this.currentOptions = history.current_options || [];
          this.currentInputType = history.current_input_type || 'text';
        }

        this.saveSession();
        this.startPolling();
        this.startWebSocket();
        this.render();
        this.scrollToBottom();
      } catch (err) {
        this.error = err.message;
        this.renderError();
      } finally {
        this.isLoading = false;
        this.render();
      }
    }

    renderMessages() {
      const effectiveColor = this.widgetConfig?.settings?.primaryColor || this.config.primaryColor;

      let html = '<div class="lc-messages">';

      this.messages.forEach(msg => {
        const isUser = msg.sender === 'user';
        const isAgent = msg.sender === 'agent';
        const time = new Date(msg.timestamp).toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' });

        let content = msg.content;
        let fileHtml = '';

        if (msg.file) {
          fileHtml = `<div class="lc-message-file">📎 ${msg.file.name}</div>`;
        }

        html += `
                    <div class="lc-message ${isUser ? 'lc-message-user' : 'lc-message-bot'}">
                        <div class="lc-message-bubble" style="${isUser ? `background-color: ${effectiveColor}` : ''}">
                            ${isAgent ? '<span class="lc-agent-badge">Temsilci</span>' : ''}
                            <p>${content}</p>
                            ${fileHtml}
                            <span class="lc-message-time">${time}</span>
                        </div>
                    </div>
                `;
      });

      if (this.isLoading) {
        html += `
                    <div class="lc-typing">
                        <span></span><span></span><span></span>
                    </div>
                `;
      }

      // Options
      if (this.currentOptions.length > 0 && !this.hasEnded) {
        html += '<div class="lc-options">';
        this.currentOptions.forEach(opt => {
          html += `<button class="lc-option-btn" data-value="${opt.value || opt.label}">${opt.label}</button>`;
        });
        html += '</div>';
      }

      if (this.hasEnded) {
        html += `<div class="lc-ended-banner">Sohbet sonlandı. Teşekkür ederiz!</div>`;
      }

      html += '</div>';
      this.elements.content.innerHTML = html;

      // Bind options
      const optionBtns = this.elements.content.querySelectorAll('.lc-option-btn');
      optionBtns.forEach(btn => {
        btn.addEventListener('click', () => this.handleSend(btn.dataset.value));
      });
    }

    async handleSend(text = null) {
      const msg = text || this.elements.input.value.trim();
      if (!msg || this.isLoading) return;

      // If called from button click (not option), clear input
      if (!text) {
        this.elements.input.value = '';
      }

      // Optimistic update
      const tempId = 'temp_' + Date.now();
      this.messages.push({
        id: tempId,
        content: msg,
        sender: 'user',
        timestamp: new Date().toISOString()
      });

      this.isLoading = true;
      this.renderMessages();
      this.scrollToBottom();

      try {
        const data = await this.api.sendMessage(this.user.id, msg);

        // Update state
        if (data.session_id) this.sessionId = data.session_id;
        this.isLiveAgentMode = (data.mode === 'live_agent');
        this.currentOptions = data.options || [];
        this.currentInputType = data.input_type || 'text';
        if (data.ended) this.hasEnded = true;

        // Add bot response
        if (data.response) {
          this.messages.push({
            id: 'bot_' + Date.now(),
            content: data.response,
            sender: data.mode === 'live_agent' ? 'agent' : 'bot',
            timestamp: new Date().toISOString()
          });
        }

        this.saveSession();

      } catch (err) {
        this.error = err.message;
        // Remove optimistic message
        this.messages = this.messages.filter(m => m.id !== tempId);
      } finally {
        this.isLoading = false;
        this.render();
        this.scrollToBottom();
      }
    }

    async handleFileSelect(e) {
      const file = e.target.files[0];
      if (!file) return;

      // validations
      if (file.size > 5 * 1024 * 1024) {
        alert('Dosya boyutu 5MB\'dan büyük olamaz.');
        return;
      }
      if (!['image/jpeg', 'image/png'].includes(file.type)) {
        alert('Sadece JPG ve PNG dosyaları yüklenebilir.');
        return;
      }

      this.isLoading = true;
      this.render(); // disable inputs

      try {
        const data = await this.api.sendFile(this.user.id, file);

        // Add optimistic/real file message (simplification here, usually we wait for server)
        this.messages.push({
          id: 'file_' + Date.now(),
          content: `[Dosya: ${file.name}]`,
          sender: 'user',
          timestamp: new Date().toISOString(),
          file: { name: file.name }
        });

        if (data.response) {
          this.messages.push({
            id: 'bot_' + Date.now(),
            content: data.response,
            sender: data.mode === 'live_agent' ? 'agent' : 'bot',
            timestamp: new Date().toISOString()
          });
        }

        this.currentOptions = data.options || [];
        this.currentInputType = data.input_type || 'text';
        if (data.ended) this.hasEnded = true;
        if (data.mode === 'live_agent') this.isLiveAgentMode = true;

        this.saveSession();

      } catch (err) {
        this.error = err.message;
        this.renderError();
      } finally {
        this.isLoading = false;
        e.target.value = ''; // Reset file input
        this.render();
        this.scrollToBottom();
      }
    }

    resetChat() {
      if (!confirm('Sohbeti sonlandırmak istediğinize emin misiniz?')) return;

      this.messages = [];
      this.user = null;
      this.sessionId = null;
      this.isInitialized = false;
      this.hasEnded = false;
      this.isLiveAgentMode = false;
      this.currentOptions = [];
      this.error = null;
      this.connectionError = null; // Reset connection error on manual reset

      localStorage.removeItem(this.userKey);
      localStorage.removeItem(this.sessionKey);

      if (this.pollingInterval) clearInterval(this.pollingInterval);
      this.stopWebSocket();

      this.render();
    }

    scrollToBottom() {
      if (this.elements.body) {
        this.elements.body.scrollTop = this.elements.body.scrollHeight;
      }
    }
  }

  // Expose to window
  window.BeeMessengerChat = BeeMessengerChat;

})(window);
