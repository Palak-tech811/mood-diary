
// MOOD DIARY APPLICATION

const moodCards = document.querySelectorAll(".mood-card");
const selectedMood = document.getElementById("selectedMood");
const journalInput = document.getElementById("journalInput");
const saveButton = document.getElementById("saveEntry");
const entriesList = document.getElementById("entriesList");

let currentMood = null;

// Display today's date
const today = new Date();
const todayKey = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0")
].join("-");

document.getElementById("todayDate").textContent =
    today.toLocaleDateString("en-IN", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric"
    });

// Load saved entries
let entries = JSON.parse(
    localStorage.getItem("moodDiaryEntries")
) || [];

// Select a mood
moodCards.forEach(card => {

    card.addEventListener("click", () => {

        moodCards.forEach(item =>
            item.classList.remove("active")
        );

        card.classList.add("active");

        currentMood = {
            name: card.dataset.mood,
            emoji: card.dataset.emoji
        };

        selectedMood.textContent =
            currentMood.emoji + " " + currentMood.name;

    });

});

// Save today's journal
saveButton.addEventListener("click", () => {

    if (!currentMood) {
        alert("Please select your mood first! 🌸");
        return;
    }

    const note = journalInput.value.trim();

    if (!note) {
        alert("Write a little something about your day!");
        return;
    }

    const existingIndex = entries.findIndex(
        entry => entry.dateKey === todayKey
    );

    const newEntry = {
        dateKey: todayKey,
        date: today.toLocaleDateString("en-IN", {
            day: "numeric",
            month: "short",
            year: "numeric"
        }),
        mood: currentMood.name,
        emoji: currentMood.emoji,
        note: note
    };

    if (existingIndex >= 0) {
        entries[existingIndex] = newEntry;
    } else {
        entries.unshift(newEntry);
    }

    localStorage.setItem(
        "moodDiaryEntries",
        JSON.stringify(entries)
    );

    renderEntries();

    document.getElementById("saveMessage").textContent =
        "Your little memory has been saved! 💗";

});

// Display recent entries
function renderEntries() {

    entriesList.innerHTML = "";

    if (entries.length === 0) {
        entriesList.innerHTML = `
            <div class="empty-message">
                No entries yet. Start by recording how you feel today! 🌷
            </div>
        `;
        return;
    }

    entries.forEach(entry => {

        const card = document.createElement("div");
        card.className = "entry-card";

        const top = document.createElement("div");
        top.className = "entry-top";

        const mood = document.createElement("span");
        mood.className = "entry-mood";
        mood.textContent = `${entry.emoji} ${entry.mood}`;

        const date = document.createElement("span");
        date.className = "entry-date";
        date.textContent = entry.date;

        const note = document.createElement("p");
        note.textContent = entry.note;

        top.append(mood, date);
        card.append(top, note);
        entriesList.appendChild(card);

    });

}

// Show saved entries when page loads
renderEntries();
