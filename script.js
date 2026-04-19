const quoteText = document.getElementById("quote");
const button = document.getElementById("btn");

const quotes = [
  "Push yourself, because no one else is going to do it for you.",
  "Success doesn’t come from what you do occasionally, it comes from consistency.",
  "Dream big and dare to fail.",
  "Do something today that your future self will thank you for.",
  "Don’t watch the clock; do what it does. Keep going."
];

function generateQuote() {
  const randomIndex = Math.floor(Math.random() * quotes.length);
  quoteText.textContent = quotes[randomIndex];
}

button.addEventListener("click", generateQuote);