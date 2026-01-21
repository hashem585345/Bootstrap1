// ------------------------------
// Elemente auswählen
// ------------------------------
const userInput = document.getElementById("userInput");
const sendMessageBtn = document.getElementById("sendMessageBtn");
const messageContainer = document.getElementById("messageContainer");

// ------------------------------
// Event: Nachricht senden
// ------------------------------
sendMessageBtn.addEventListener("click", function() {
    // Den eingegebenen Text holen
    const text = userInput.value.trim();

    // Überprüfen, ob der Text leer ist
    if(text === "") {
        alert("Bitte geben Sie zuerst eine Nachricht ein!");
        return;
    }

    // Gewählte Position der Nachricht ermitteln
    const position = document.querySelector('input[name="position"]:checked').value;

    // Neue Nachricht erstellen
    const message = document.createElement("div");
    message.classList.add("message", position);
    message.textContent = text;

    // Nachricht zum Container hinzufügen
    messageContainer.appendChild(message);

    // Eingabefeld leeren
    userInput.value = "";

    // Scrollen, damit die neue Nachricht sichtbar ist
    message.scrollIntoView({behavior: "smooth"});
});
