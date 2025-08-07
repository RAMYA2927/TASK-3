// Quiz Logic
function checkAnswer(answer) {
  const result = document.getElementById("quiz-result");
  if (answer === "Delhi") {
    result.textContent = "✅ Correct!";
    result.style.color = "green";
  } else {
    result.textContent = "❌ Try again!";
    result.style.color = "red";
  }
}

// API Fetch Logic
async function getJoke() {
  const jokeElement = document.getElementById("joke");
  jokeElement.textContent = "Loading joke...";
  
  try {
    const response = await fetch("https://official-joke-api.appspot.com/jokes/random");
    const data = await response.json();
    jokeElement.textContent = `${data.setup} - ${data.punchline}`;
  } catch (error) {
    jokeElement.textContent = "❌ Failed to fetch joke.";
    console.error(error);
  }
}
