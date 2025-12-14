// ========================================
// EMOTION ANALYSIS
// ========================================

function analyzeEmotion(text) {
    const lowerText = text.toLowerCase();

    const emotionIndicators = {
        happy: ['happy', 'joy', 'excited', 'great', 'wonderful', 'amazing', 'love', 'enjoy'],
        sad: ['sad', 'unhappy', 'depressed', 'miserable', 'upset', 'cry'],
        angry: ['angry', 'mad', 'furious', 'annoyed', 'frustrated', 'hate'],
        fear: ['scared', 'afraid', 'fear', 'worried', 'anxious', 'nervous'],
        surprise: ['surprised', 'shocked', 'amazed', 'wow']
    };

    let maxScore = 0;
    let detectedEmotion = 'neutral';

    for (const [emotion, words] of Object.entries(emotionIndicators)) {
        const score = words.filter(w => lowerText.includes(w)).length;
        if (score > maxScore) {
            maxScore = score;
            detectedEmotion = emotion;
        }
    }
    return detectedEmotion;
}

// ========================================
// CONFIGURATION
// ========================================

let conversationHistory = [];
let isProcessing = false;

// ========================================
// DOM ELEMENTS
// ========================================

const elements = {
    messagesContainer: document.getElementById('messagesContainer'),
    messageInput: document.getElementById('messageInput'),
    sendBtn: document.getElementById('sendBtn'),
    typingIndicator: document.getElementById('typingIndicator'),
    charCount: document.getElementById('charCount')
};

// ========================================
// INITIALIZATION
// ========================================

document.addEventListener('DOMContentLoaded', () => {
    addMessage("👋 Hello! I'm an empathetic AI assistant. How are you feeling today?", "bot");
});

// ========================================
// MESSAGE HANDLING
// ========================================

elements.sendBtn.addEventListener('click', handleSendMessage);
elements.messageInput.addEventListener('keydown', e => {
    if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        handleSendMessage();
    }
});

async function handleSendMessage() {
    const message = elements.messageInput.value.trim();
    if (!message || isProcessing) return;

    isProcessing = true;
    elements.sendBtn.disabled = true;

    const emotion = analyzeEmotion(message);
    addMessage(message, 'user', emotion);

    elements.messageInput.value = '';
    updateCharCount();

    const userMessage = `
User emotion: ${emotion}
User message: ${message}
`;

    conversationHistory.push({
        role: 'user',
        content: userMessage
    });

    showTypingIndicator();

    try {
        const response = await callAPI();
        hideTypingIndicator();
        addMessage(response, 'bot');

        // 🌟 CORRECTION CRUCIALE : Changer le rôle de 'assistant' à 'model'
        conversationHistory.push({
            role: 'model',
            content: response
        });

    } catch (error) {
        hideTypingIndicator();
        addMessage("⚠️ Sorry, something went wrong. Please try again.", "bot");
        console.error(error);
    }

    isProcessing = false;
    elements.sendBtn.disabled = false;
}

// ========================================
// GEMINI API CALL (CORRIGÉ)
// ========================================

async function callAPI() {
    const response = await fetch("http://localhost:3000/api/chat", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            contents: buildConversationContents()
        })
    });

    if (!response.ok) {
        throw new Error("Backend error");
    }

    const data = await response.json();

    if (!data.candidates || !data.candidates[0]) {
        throw new Error("Invalid Gemini response");
    }

    return data.candidates[0].content.parts[0].text;
}
function buildConversationContents() {
    // Le system prompt est dans server.js. On ne retourne que l'historique pur.
    return conversationHistory.map(msg => ({
        role: msg.role,
        parts: [{ text: msg.content }]
    }));
}


// ========================================
// UI FUNCTIONS
// ========================================

function addMessage(text, type, emotion = null) {
    const div = document.createElement('div');
    div.className = `message ${type}-message`;

    if (emotion && type === 'user') {
        div.classList.add(`emotion-${emotion}`);
    }

    div.innerHTML = `
        <div class="message-text">${formatMessage(text)}</div>
        <div class="message-time">${new Date().toLocaleTimeString()}</div>
    `;

    elements.messagesContainer.appendChild(div);
    elements.messagesContainer.scrollTop = elements.messagesContainer.scrollHeight;
}

function showTypingIndicator() {
    elements.typingIndicator.style.display = 'block';
}

function hideTypingIndicator() {
    elements.typingIndicator.style.display = 'none';
}

function updateCharCount() {
    elements.charCount.textContent = `${elements.messageInput.value.length}/2000`;
}

function formatMessage(text) {
    return text
        .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
        .replace(/\*(.*?)\*/g, '<em>$1</em>')
        .replace(/\n/g, '<br>');
}