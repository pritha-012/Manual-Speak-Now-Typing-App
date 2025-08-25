import React, { useState } from 'react';
import './App.css';


function DefaultComponent() {
  const [typedText, setTypedText] = useState("");
  const [speechRate, setSpeechRate] = useState(1);
  const handleSpeakNow = () => {
    if (typedText.trim() === "") return;

    const utterance = new SpeechSynthesisUtterance(typedText);
    utterance.rate = speechRate;
    speechSynthesis.speak(utterance);
  };

  const handleChange = (e) => {
    const input=e.target.value;
    if(input.length>300){
        alert("Character limit reached! You can't type more than 100 characters.");
        return;
    }
    setTypedText(input);
  };

  const handleSpeechChange= (e) => {
    setSpeechRate(parseFloat(e.target.value));
  };
  function handleReset() {
    setTypedText(""); 
  }

  return(
    <div className='container'>
        <h2>Manual <b>"Speak Now"</b> Typing App</h2>
        <textarea value={typedText} onChange={handleChange} placeholder='Type anything....'></textarea>
         <p>🔊 Voice Speed:
        <input
          type="range"
          min="0.5"
          max="2"
          step="0.1"
          value={speechRate}
          onChange={handleSpeechChange}
        />
        <span> {speechRate}x</span>
      </p>
      <button onClick={handleSpeakNow}>Speak Now</button>
      <button onClick={handleReset}>RESET</button>
    </div>
     
  );
}
export default DefaultComponent;