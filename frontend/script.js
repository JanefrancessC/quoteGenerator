let containerEl = document.getElementById("container");
let quoteBtn = document.getElementById("new-quote");

async function displayQuotes() {
  const url =
    "https://janefrancessc-quote-server-backend.hosting.codeyourfuture.io/";

  try {
    const response = await fetch(url);

    if (!response.ok) throw new Error(`Status: ${response.status}`);

    const result = await response.text();
    containerEl.innerText = result;
  } catch (error) {
    console.error(error.message);
  }
}

quoteBtn.addEventListener("click", displayQuotes);

displayQuotes();
