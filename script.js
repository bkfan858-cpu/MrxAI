document.addEventListener('DOMContentLoaded', () => {
    const chatMessages = document.getElementById('chatMessages');
    const userInput = document.getElementById('userInput');
    const sendBtn = document.getElementById('sendBtn');
    const typingIndicator = document.getElementById('typingIndicator');

    // 1. Handle Send Events
    function handleSend() {
        const text = userInput.value.trim();
        if (!text) return;

        // Render user message
        appendMessage(text, 'user-message');
        userInput.value = '';

        // Trigger bot thought process
        showTyping(true);
        
        // Fetch from API
        getAIResponse(text)
            .then(reply => {
                showTyping(false);
                appendMessage(reply, 'bot-message');
            })
            .catch(err => {
                showTyping(false);
                appendMessage("Sorry, I ran into an error connecting to my brain.", 'bot-message');
                console.error(err);
            });
    }

    // 2. Append Message to Window
    function appendMessage(text, className) {
        const messageDiv = document.createElement('div');
        messageDiv.classList.add('message', className);
        messageDiv.textContent = text;
        chatMessages.appendChild(messageDiv);
        
        // Auto-scroll to latest message
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    // 3. Toggle Typing Visual
    function showTyping(isVisible) {
        typingIndicator.style.display = isVisible ? 'flex' : 'none';
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    // 4. API Core Function
    async function getAIResponse(userPrompt) {
        // --- CHOOSE YOUR API TYPE BELOW ---

        // OPTION A: MOCK LOCAL RESPONSE (For testing without an API key)
        // Remove or comment this block out when you plug in a real API key.
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve(`You said: "${userPrompt}". To connect a real AI brain, configure the API fetch call in script.js!`);
            }, 1200);
        });

        /* 
        // OPTION B: ACTUAL OPENAI / COMPATIBLE API HOOK
        // Un-comment this block to use a real API. 
        // WARNING: Storing keys in frontend JavaScript exposes them to the browser. 
        // For production, always route requests through a secure backend server.

        const API_KEY = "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"; 
        const ENDPOINT = "https://api.openai.com/v1/chat/completions";

        const response = await fetch(ENDPOINT, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${API_KEY}`
            },
            body: JSON.stringify({
                model: "gpt-4o-mini", // or preferred model
                messages: [{ role: "user", content: userPrompt }]
            })
        });

        const data = await response.json();
        return data.choices[0].message.content;
        */
    }

    // Event Listeners
    sendBtn.addEventListener('click', handleSend);
    userInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleSend();
    });
});