const chatWindow = document.getElementById('chat-window');
const chatForm = document.getElementById('chat-form');
const userInput = document.getElementById('user-input');

// Simple symptom keywords and suggestions
const symptomMap = [
    {
        keywords: ['fever', 'chills', 'temperature'],
        conditions: ['Common cold', 'Flu', 'Viral infection'],
        advice: 'If your fever is high or persistent, consider visiting a healthcare provider.'
    },
    {
        keywords: ['cough', 'sore throat', 'phlegm'],
        conditions: ['Common cold', 'Flu', 'Throat infection'],
        advice: 'Stay hydrated and monitor your symptoms. Seek care if breathing is difficult.'
    },
    {
        keywords: ['headache', 'migraine'],
        conditions: ['Tension headache', 'Migraine'],
        advice: 'Rest in a quiet, dark room. If headaches are severe or frequent, consult a doctor.'
    },
    {
        keywords: ['stomach', 'nausea', 'vomit', 'diarrhea'],
        conditions: ['Stomach upset', 'Gastroenteritis'],
        advice: 'Drink fluids and rest. If symptoms persist or worsen, seek medical attention.'
    },
    {
        keywords: ['chest pain', 'shortness of breath'],
        conditions: ['Heart-related issue', 'Respiratory issue'],
        advice: 'Chest pain or difficulty breathing can be serious. Please contact emergency services.'
    }
];

function addMessage(text, sender) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${sender}`;
    const bubbleDiv = document.createElement('div');
    bubbleDiv.className = `bubble ${sender}`;
    bubbleDiv.textContent = text;
    messageDiv.appendChild(bubbleDiv);
    chatWindow.appendChild(messageDiv);
    chatWindow.scrollTop = chatWindow.scrollHeight;
}


async function getBotResponse(input) {
    try {
        const response = await fetch('http://127.0.0.1:5000/assess', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ symptoms: input })
        });
        if (!response.ok) {
            throw new Error('Server error');
        }
        const data = await response.json();
        // Format the bot reply with risk level, precaution, and questions
        let reply = `<strong>Risk Level:</strong> ${data.risk_level}<br>`;
        reply += `<strong>Precaution:</strong> ${data.precaution}<br>`;
        reply += `<strong>Questions for you:</strong><ul>`;
        for (const q of data.questions) {
            reply += `<li>${q}</li>`;
        }
        reply += `</ul>`;
        return reply;
    } catch (error) {
        return 'Sorry, there was a problem connecting to the assessment service. Please try again later.';
    }
}


chatForm.addEventListener('submit', async function(e) {
    e.preventDefault();
    const userText = userInput.value.trim();
    if (!userText) return;
    addMessage(userText, 'user');
    addMessage('Typing...', 'bot');
    const botReply = await getBotResponse(userText);
    // Remove the 'Typing...' message
    const typingMsg = chatWindow.querySelector('.message.bot:last-child .bubble.bot');
    if (typingMsg && typingMsg.textContent === 'Typing...') {
        typingMsg.innerHTML = botReply;
    } else {
        addMessage(botReply, 'bot');
    }
    userInput.value = '';
});

// Initial bot greeting
addMessage('Haanji.. kya dikkat hogyiii??', 'bot');
