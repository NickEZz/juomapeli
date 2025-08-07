
// Juomapeli React-pohja
// Perustoiminnallisuus: Pelaajien syöttö, kategorian valinta, random kysymykset ilman toistoa

import { useState } from "react";
import "./App.css";
import questions from "./questions.json";

export default function App() {
  const [step, setStep] = useState("setup");
  const [players, setPlayers] = useState([]);
  const [nameInput, setNameInput] = useState("");
  const [category, setCategory] = useState("");
  const [questionsLeft, setQuestionsLeft] = useState([]);
  const [currentPlayerIndex, setCurrentPlayerIndex] = useState(0);
  const [currentQuestion, setCurrentQuestion] = useState("");

  function addPlayer() {
    if (nameInput.trim()) {
      setPlayers([...players, nameInput.trim()]);
      setNameInput("");
    }
  }

  function startGame() {
    if (players.length > 0 && category && questions[category]) {
      const shuffled = [...questions[category]].sort(() => 0.5 - Math.random());
      setQuestionsLeft(shuffled);
      setStep("game");
    }
  }

  function nextTurn() {
    if (questionsLeft.length === 0) {
      setStep("end");
      return;
    }
    const nextQ = questionsLeft.pop();
    setCurrentQuestion(nextQ);
    setQuestionsLeft([...questionsLeft]);
    setCurrentPlayerIndex((currentPlayerIndex + 1) % players.length);
  }
  function removePlayer(index) {
    const newPlayers = [...players];
    newPlayers.splice(index, 1);
    setPlayers(newPlayers);
  }
  

  return (
    <div className="container">
      {step === "setup" && (
        <>
          <h1 className="Main">Juomapeli</h1>

          <input
            type="text"
            placeholder="Pelaajan nimi"
            value={nameInput}
            onChange={(e) => setNameInput(e.target.value)}
            className="input"
          />

          <button onClick={addPlayer} className="btn btn-blue">
            Lisää pelaaja
          </button>

          <div className="player-list">
            <h2 className="section-title">Pelaajat:</h2>
            <ul>
              {players.map((p, i) => (
                <li key={i} className="player-item">
                  <span>{p}</span>
                  <button
                    onClick={() => removePlayer(i)}
                    className="btn btn-red small"
                  >
                    Poista
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="input"
          >
            <option value="">Valitse kategoria</option>
            {Object.keys(questions).map((cat) => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>

          <button
            onClick={startGame}
            disabled={!category || players.length === 0}
            className="btn btn-green"
          >
            Aloita peli
          </button>
        </>
      )}

      {step === "game" && (
        <>
          <h2 className="subtitle">Vuorossa: {players[currentPlayerIndex]}</h2>
          <p className="question">{currentQuestion || "Paina seuraava kysymys"}</p>
          <button onClick={nextTurn} className="btn btn-purple">
            Seuraava kysymys
          </button>
        </>
      )}

      {step === "end" && (
        <>
          <h2 className="subtitle">Peli päättyi!</h2>
          <button
            onClick={() => {
              setStep("setup");
              setCurrentPlayerIndex(0);
              setCurrentQuestion("");
              setCategory("");
              setQuestionsLeft([]);
            }}
            className="btn btn-red"
          >
            Pelaa uudestaan
          </button>
        </>
      )}
    </div>
  );
}