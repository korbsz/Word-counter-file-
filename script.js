const textInput = document.getElementById("textInput");
const wordCount = document.getElementById("wordCount");

textInput.addEventListener("input", () => {
  let text = textInput.value.trim();
  let words = text.split(/\s+/).filter(word => word.length > 0);
  wordCount.textContent = words.length;
});