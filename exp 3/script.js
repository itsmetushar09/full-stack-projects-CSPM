
const messageInput = document.getElementById('messageInput');
const sendBtn = document.getElementById('sendBtn');
const messageDisplay = document.getElementById('messageDisplay');




function appendMessage(text, type) {
    const wrapper = document.createElement('div');
    wrapper.classList.add('message-wrapper', type);

    wrapper.innerHTML = `
        <div class="message-bubble">
            ${text}
            <span class="timestamp">${getTime()}</span>
        </div>
    `;

    messageDisplay.appendChild(wrapper);
    
    
    messageDisplay.scrollTop = messageDisplay.scrollHeight;
}


function sendMessage() {
    const text = messageInput.value.trim();
    if (text === "") return;

    appendMessage(text, 'message-sent');
    messageInput.value = '';

    
    setTimeout(() => {
        const botResponses = [
            "I'm on it!",
            "Can you tell me more?",
            "That sounds great.",
            "I'm just a demo bot developed by Tushar, but I hear you!"
        ];
        const randomChoice = botResponses[Math.floor(Math.random() * botResponses.length)];
        appendMessage(randomChoice, 'message-received');
    }, 1000);
}


sendBtn.addEventListener('click', sendMessage);

messageInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') sendMessage();
});