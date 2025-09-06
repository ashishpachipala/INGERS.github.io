/**
 * Production-Ready Chatbot with n8n Integration
 * Clean, standalone JavaScript code for chatbot functionality
 */

class ProductionChatbot {
    constructor() {
        this.webhookUrl = 'https://ashishbulty.app.n8n.cloud/webhook/fbf16252-dc7e-4c26-92e2-e82f88fbb880';
        this.isOpen = false;
        this.init();
    }

    init() {
        this.createChatbotUI();
        this.bindEvents();
        this.addWelcomeMessage();
    }

    createChatbotUI() {
        // Create chatbot container
        const chatbotHTML = `
            <div id="chatbot-container" class="chatbot-container">
                <button id="chatbot-trigger" class="chatbot-trigger">
                    <i class="fas fa-robot"></i>
                </button>
                
                <div id="chatbot-panel" class="chatbot-panel hidden">
                    <div class="chatbot-header">
                        <div class="chatbot-info">
                            <h3>AI Assistant</h3>
                            <div class="chatbot-status">
                                <div class="status-indicator connected"></div>
                                <span>Ready</span>
                            </div>
                        </div>
                        <button id="close-chatbot" class="panel-close">
                            <i class="fas fa-times"></i>
                        </button>
                    </div>
                    
                    <div id="chatbot-messages" class="chatbot-messages">
                        <!-- Messages will be added here -->
                    </div>
                    
                    <div class="chatbot-input-area">
                        <div class="input-group">
                            <input type="text" id="chatbot-input" class="form-control" placeholder="Type your message here...">
                            <button id="send-message" class="send-button">
                                <i class="fas fa-paper-plane"></i>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;

        // Add to page
        document.body.insertAdjacentHTML('beforeend', chatbotHTML);
    }

    bindEvents() {
        // Toggle chatbot
        document.getElementById('chatbot-trigger').addEventListener('click', () => {
            this.toggleChatbot();
        });

        // Close chatbot
        document.getElementById('close-chatbot').addEventListener('click', () => {
            this.closeChatbot();
        });

        // Send message
        document.getElementById('send-message').addEventListener('click', () => {
            this.sendMessage();
        });

        // Enter key to send
        document.getElementById('chatbot-input').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.sendMessage();
            }
        });
    }

    toggleChatbot() {
        const panel = document.getElementById('chatbot-panel');
        if (this.isOpen) {
            panel.classList.add('hidden');
            this.isOpen = false;
        } else {
            panel.classList.remove('hidden');
            this.isOpen = true;
            // Focus input when opening
            setTimeout(() => {
                document.getElementById('chatbot-input').focus();
            }, 100);
        }
    }

    closeChatbot() {
        document.getElementById('chatbot-panel').classList.add('hidden');
        this.isOpen = false;
    }

    async sendMessage() {
        const input = document.getElementById('chatbot-input');
        const message = input.value.trim();
        
        if (!message) return;

        // Clear input and display user message
        input.value = '';
        this.addMessage(message, 'user');
        
        // Show typing indicator
        this.showTypingIndicator();

        try {
            // Send to n8n webhook
            const response = await this.sendToN8N(message);
            this.hideTypingIndicator();
            
            // Display bot response
            const botMessage = response.reply || response.message || 'I received your message.';
            this.addMessage(botMessage, 'bot');

        } catch (error) {
            this.hideTypingIndicator();
            console.error('Chatbot error:', error);
            this.addMessage('❌ Sorry, I\'m having trouble connecting to the server. Please try again later.', 'bot');
        }
    }

    async sendToN8N(message) {
        const payload = {
            message: message
        };

        const response = await fetch(this.webhookUrl, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(payload)
        });

        if (!response.ok) {
            throw new Error(`HTTP ${response.status}: ${response.statusText}`);
        }

        return await response.json();
    }

    addMessage(text, sender) {
        const messagesContainer = document.getElementById('chatbot-messages');
        const messageDiv = document.createElement('div');
        
        messageDiv.className = `message ${sender}`;
        messageDiv.innerHTML = `
            <div class="message-content">
                ${this.escapeHtml(text)}
            </div>
            <div class="message-time">
                ${new Date().toLocaleTimeString()}
            </div>
        `;

        messagesContainer.appendChild(messageDiv);
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }

    addWelcomeMessage() {
        this.addMessage('Hello! I\'m your AI assistant. How can I help you today?', 'bot');
    }

    showTypingIndicator() {
        const messagesContainer = document.getElementById('chatbot-messages');
        const typingDiv = document.createElement('div');
        typingDiv.id = 'typing-indicator';
        typingDiv.className = 'message bot typing';
        typingDiv.innerHTML = `
            <div class="message-content">
                <div class="typing-dots">
                    <span></span><span></span><span></span>
                </div>
            </div>
        `;
        messagesContainer.appendChild(typingDiv);
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }

    hideTypingIndicator() {
        const typingIndicator = document.getElementById('typing-indicator');
        if (typingIndicator) {
            typingIndicator.remove();
        }
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
}

// Initialize chatbot when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    new ProductionChatbot();
});

// CSS Styles (add to your stylesheet or <style> tag)
const chatbotStyles = `
.chatbot-container {
    position: fixed;
    bottom: 24px;
    right: 24px;
    z-index: 2000;
}

.chatbot-trigger {
    width: 64px;
    height: 64px;
    background: linear-gradient(135deg, #3b82f6, #1d4ed8);
    color: white;
    border: none;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 24px;
    cursor: pointer;
    box-shadow: 0 10px 25px rgba(0,0,0,0.15);
    transition: all 0.3s ease;
}

.chatbot-trigger:hover {
    transform: scale(1.1);
}

.chatbot-panel {
    position: absolute;
    bottom: 80px;
    right: 0;
    width: 400px;
    height: 500px;
    background: white;
    border: 1px solid #e5e7eb;
    border-radius: 16px;
    box-shadow: 0 20px 60px rgba(0,0,0,0.3);
    display: flex;
    flex-direction: column;
    opacity: 0;
    transform: scale(0.9);
    transition: all 0.3s ease;
}

.chatbot-panel:not(.hidden) {
    opacity: 1;
    transform: scale(1);
}

.chatbot-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 16px;
    border-bottom: 1px solid #e5e7eb;
    background: linear-gradient(135deg, #f0f9ff, #e0f2fe);
    border-radius: 16px 16px 0 0;
}

.chatbot-info h3 {
    margin: 0;
    font-size: 18px;
    font-weight: 600;
    color: #1f2937;
}

.chatbot-status {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 12px;
    color: #059669;
    font-weight: 500;
}

.status-indicator {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: #059669;
    animation: pulse 2s infinite;
}

.panel-close {
    background: #f3f4f6;
    border: none;
    border-radius: 8px;
    width: 32px;
    height: 32px;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #6b7280;
}

.chatbot-messages {
    flex: 1;
    overflow-y: auto;
    padding: 16px;
    display: flex;
    flex-direction: column;
    gap: 12px;
}

.message {
    max-width: 80%;
    word-wrap: break-word;
}

.message.user {
    align-self: flex-end;
}

.message.bot {
    align-self: flex-start;
}

.message-content {
    padding: 12px 16px;
    border-radius: 18px;
    font-size: 14px;
    line-height: 1.4;
}

.message.user .message-content {
    background: #3b82f6;
    color: white;
    border-bottom-right-radius: 4px;
}

.message.bot .message-content {
    background: #f1f5f9;
    color: #374151;
    border-bottom-left-radius: 4px;
}

.message-time {
    font-size: 10px;
    color: #9ca3af;
    margin-top: 4px;
    text-align: right;
}

.message.bot .message-time {
    text-align: left;
}

.typing-dots {
    display: flex;
    gap: 4px;
    align-items: center;
}

.typing-dots span {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: #9ca3af;
    animation: typing 1.4s infinite ease-in-out;
}

.typing-dots span:nth-child(2) {
    animation-delay: 0.2s;
}

.typing-dots span:nth-child(3) {
    animation-delay: 0.4s;
}

.chatbot-input-area {
    padding: 16px;
    border-top: 1px solid #e5e7eb;
}

.input-group {
    display: flex;
    gap: 8px;
}

.form-control {
    flex: 1;
    padding: 12px 16px;
    border: 1px solid #d1d5db;
    border-radius: 24px;
    font-size: 14px;
    outline: none;
    transition: border-color 0.2s;
}

.form-control:focus {
    border-color: #3b82f6;
}

.send-button {
    width: 40px;
    height: 40px;
    background: #3b82f6;
    color: white;
    border: none;
    border-radius: 50%;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 14px;
    transition: background-color 0.2s;
}

.send-button:hover {
    background: #2563eb;
}

.hidden {
    display: none !important;
}

@keyframes pulse {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.5; }
}

@keyframes typing {
    0%, 60%, 100% { transform: translateY(0); }
    30% { transform: translateY(-10px); }
}

@media (max-width: 480px) {
    .chatbot-panel {
        width: calc(100vw - 48px);
        right: 24px;
        left: 24px;
    }
}
`;

// Add styles to page
const styleSheet = document.createElement('style');
styleSheet.textContent = chatbotStyles;
document.head.appendChild(styleSheet);

