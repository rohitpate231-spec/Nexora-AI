
/* =====================================
   NEXORA AI - MAIN JAVASCRIPT ENGINE
   ===================================== */

const chatForm = document.getElementById("chatForm");
const userInput = document.getElementById("userInput");
const chatMessages = document.getElementById("chatMessages");
const welcome = document.getElementById("welcome");
const newChatButton = document.getElementById("newChat");

// Add message to chat
function addMessage(text, sender) {

    const message = document.createElement("div");

    message.classList.add("message", sender);
    message.textContent = text;

    chatMessages.appendChild(message);

    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Handle chat submission
chatForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const userMessage = userInput.value.trim();

    if (!userMessage) return;

    // Hide welcome screen
    welcome.style.display = "none";

    // Show user message
    addMessage(userMessage, "user");

    // Clear input
    userInput.value = "";

    // Temporary response until AI backend is connected
    setTimeout(function() {

        addMessage(
            "Nexora AI is ready for its AI engine connection. The backend integration is our next development step.",
            "ai"
        );

    }, 500);

});

// Start a new chat
newChatButton.addEventListener("click", function() {

    chatMessages.innerHTML = "";

    welcome.style.display = "block";

    userInput.value = "";

    userInput.focus();

});

console.log("Nexora AI Frontend Initialized Successfully!");
