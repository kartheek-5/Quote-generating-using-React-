import { useState, useEffect } from "react";
import "./index.css";

function App() {
  const [quote, setQuote] = useState("");
  const [author, setAuthor] = useState("");

  async function fetchQuote() {
    const response = await fetch("https://dummyjson.com/quotes/random");
    const data = await response.json();

    setQuote(data.quote);
    setAuthor(data.author);
  }

  useEffect(() => {
    fetchQuote();
  }, []);

  return (
    <div className="container">
      <h1>💬 React Day 8: Random Quote Generator</h1>

      <div className="quote-box">
        <p className="quote">“{quote}”</p>
        <p className="author">— {author}</p>
      </div>

      <button onClick={fetchQuote}>New Quote</button>
    </div>
  );
}

export default App;
