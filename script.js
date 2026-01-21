// ------------------------
// Elemente auswählen
// ------------------------
const mainTitle = document.getElementById("mainTitle"); // H1-Titel
const userInput = document.getElementById("userInput"); // Eingabefeld
const updateTitleBtn = document.getElementById("updateTitleBtn"); // Button

// ------------------------
// Event: Button klicken
// ------------------------
updateTitleBtn.addEventListener("click", function() {
    // Holen Sie den eingegebenen Text
    const newTitle = userInput.value.trim();

    if(newTitle !== "") {
        // Aktualisieren Sie den Haupttitel
        mainTitle.textContent = newTitle;

        // Leeren Sie das Eingabefeld nach der Aktualisierung
        userInput.value = "";

        // Optional: Nachricht anzeigen
        alert("Der Titel wurde erfolgreich geändert!");
    } else {
        alert("Bitte geben Sie zuerst einen Text ein!");
    }
});
