    # 🤖 AI Chatbot Application

A modern, premium chatbot web application with API integration, featuring a sleek dark-themed UI with glassmorphism effects, smooth animations, and responsive design.

## ✨ Features

- **🎨 Premium UI Design**: Dark theme with glassmorphism effects and vibrant gradients
- **🔌 API Integration**: Compatible with OpenAI and other REST APIs
- **💬 Real-time Chat**: Instant message display with smooth animations
- **⚙️ Settings Panel**: Configure API key, endpoint, and model
- **📱 Responsive Design**: Works perfectly on desktop, tablet, and mobile
- **🎭 Typing Indicators**: Visual feedback while AI is responding
- **💾 Local Storage**: Saves your settings and preferences
- **⌨️ Keyboard Shortcuts**: Press Enter to send, Shift+Enter for new line
- **🎯 Character Counter**: Track message length (max 2000 characters)
- **🧹 Clear Chat**: Reset conversation with one click

## 🚀 Quick Start

### 1. Open the Application

Simply open `index.html` in your web browser:
- Double-click the file, or
- Right-click → Open with → Your browser

### 2. Configure API Settings

1. Click the **Settings** button (⚙️) in the header
2. Enter your **API Key**
3. Configure the **API Endpoint** (default: OpenAI)
4. Select your preferred **Model**
5. Click **Save Settings**

### 3. Start Chatting!

Type your message in the input field and click **Send** or press **Enter**.

## 🔑 API Configuration

### OpenAI (Default)

```
API Endpoint: https://api.openai.com/v1/chat/completions
API Key: sk-your-api-key-here
Model: gpt-3.5-turbo (or gpt-4)
```

**Get your API key**: [OpenAI API Keys](https://platform.openai.com/api-keys)

### Other Compatible APIs

The chatbot works with any OpenAI-compatible API:

- **Azure OpenAI**: `https://YOUR-RESOURCE.openai.azure.com/openai/deployments/YOUR-DEPLOYMENT/chat/completions?api-version=2023-05-15`
- **Local LLMs** (LM Studio, Ollama): `http://localhost:1234/v1/chat/completions`
- **Custom Endpoints**: Any REST API following OpenAI's format

## 📁 File Structure

```
yoo/
├── index.html      # Main HTML structure
├── style.css       # Premium CSS styling
├── script.js       # JavaScript logic & API integration
└── README.md       # This file
```

## 🎨 Design System

### Color Palette

- **Primary Background**: `#0a0e27` (Deep dark)
- **Secondary Background**: `#1a1f3a` (Dark blue)
- **Accent Primary**: `#00d4ff` (Electric blue)
- **Accent Secondary**: `#8b5cf6` (Purple)
- **Success**: `#10b981` (Green)
- **Error**: `#ef4444` (Red)

### Typography

- **Font Family**: Inter, Segoe UI, sans-serif
- **Sizes**: 0.75rem - 1.5rem (responsive)

### Effects

- **Glassmorphism**: `backdrop-filter: blur(20px)`
- **Gradients**: Linear gradients for accents
- **Animations**: Smooth fade-in, typing indicators, pulse effects

## 🛠️ Customization

### Change Colors

Edit CSS custom properties in `style.css`:

```css
:root {
    --color-accent-primary: #00d4ff;  /* Your color */
    --color-accent-secondary: #8b5cf6; /* Your color */
}
```

### Modify API Parameters

Edit configuration in `script.js`:

```javascript
const CONFIG = {
    maxTokens: 1000,      // Max response length
    temperature: 0.7,     // Creativity (0-1)
};
```

### Add Custom Features

The code is well-commented and modular. Key functions:
- `addMessage()` - Add messages to chat
- `callAPI()` - Make API requests
- `handleSendMessage()` - Process user input

## 🔒 Security & Privacy

- **API keys are stored locally** in your browser's localStorage
- **No data is sent to third parties** except your configured API endpoint
- **Clear your browser data** to remove stored API keys
- **Never share your API keys** publicly

## 📱 Browser Compatibility

- ✅ Chrome/Edge (Recommended)
- ✅ Firefox
- ✅ Safari
- ✅ Opera
- ⚠️ IE11 (Limited support)

## 🐛 Troubleshooting

### "Please configure your API key" error
→ Click Settings and enter a valid API key

### "Invalid API key" error
→ Verify your API key is correct and active

### "Rate limit exceeded" error
→ Wait a few moments and try again, or upgrade your API plan

### "Network error" error
→ Check your internet connection and API endpoint URL

### Messages not appearing
→ Check browser console (F12) for errors

## 💡 Tips & Tricks

1. **Use Shift+Enter** for multi-line messages
2. **Clear chat regularly** to save API tokens
3. **Adjust temperature** in code for more creative/precise responses
4. **Test with free APIs** before using paid services
5. **Monitor API usage** to control costs

## 🎯 Advanced Usage

### Save Chat History

Uncomment in `script.js`:
```javascript
// After each message
saveChatHistory();

// On page load
loadChatHistory();
```

### Export Chat

Add a button and call:
```javascript
exportChat();
```

### Custom System Prompt

Modify in `callAPI()` function:
```javascript
{
    role: 'system',
    content: 'Your custom instructions here'
}
```

## 📄 License

This project is open source and available for personal and commercial use.

## 🤝 Support

For issues or questions:
1. Check the troubleshooting section
2. Review browser console for errors
3. Verify API endpoint and key configuration

## 🎉 Enjoy!

Your AI chatbot is ready to use. Start chatting and explore the possibilities!

---

**Built with ❤️ using Vanilla JavaScript, HTML5, and CSS3**
