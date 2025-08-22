const textInput = document.getElementById("textInput");
const wordCount = document.getElementById("wordCount");
const charcount = document.getElementById("charCount");
const toggleThemeBtn = document.getElementById("toggleThemeBtn");

textInput.addEventListener("input", () => {
    const text = textInput.value;
    const words = text.trim().split(/\s+/)
    .filter(word => word.length > 0);
    wordCount.textContent = words.length;
    charcount.textContent = text.length;
});

toggleThemeBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    toggleThemeBtn.textContent =
    document.body.classList.contains("dark") ? "☀️" : "🌙";
});
