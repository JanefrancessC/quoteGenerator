let containerEl = document.getElementById("container");
let quoteBtn = document.getElementById("new-quote");
let formEl = document.getElementById("send-quote");
let quoteEl = document.getElementById("quote");
let authorEl = document.getElementById("author");
let feedbackEl = document.getElementById("feedback");

const url =
  "https://janefrancessc-quote-server-backend.hosting.codeyourfuture.io/";

const handleSubmit = async (e) => {
  e.preventDefault();

  let quote = quoteEl.value;
  let author = authorEl.value;

  if (!quote || !author) {
    feedbackEl.innerText = "Enter a valid input";
    return;
  }

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ quote, author }),
    });

    if (!response.ok) {
      feedbackEl.innerText = await response.text();
      return;
    }

    feedbackEl.innerText = `Quote added successfully!`;

    setTimeout(() => {
      feedbackEl.innerText = "";
    }, 3000);

    quoteEl.value = "";
    authorEl.value = "";

    displayQuotes();
  } catch (error) {
    console.error(error.message);
    feedbackEl.innerText = `Something went wrong.`;
  }
};

formEl.addEventListener("submit", handleSubmit);

async function displayQuotes() {
  try {
    const response = await fetch(url);

    if (!response.ok) throw new Error(`Status: ${response.status}`);

    const result = await response.json();
    containerEl.innerHTML = `
        <p> "${result.quote}" - ${result.author}</p>
    `;
  } catch (error) {
    console.error(error.message);
  }
}

quoteBtn.addEventListener("click", displayQuotes);

displayQuotes();
