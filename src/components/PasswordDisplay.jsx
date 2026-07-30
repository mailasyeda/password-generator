import { useState } from "react";

const PasswordDisplay = () => {
  const [password, setPassword] = useState("");
  const [length, setLength] = useState(12);
  const [includeUppercase, setIncludeUppercase] = useState(true);
  const [includeLowercase, setIncludeLowercase] = useState(true);
  const [includeNumbers, setIncludeNumbers] = useState(true);
  const [includeSymbols, setIncludeSymbols] = useState(true);

  
  const generatePassword = () => {
    const upper = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const lower = "abcdefghijklmnopqrstuvwxyz";
    const nums = "0123456789";
    const sym = "!@#$%^&*()_+-={}[]<>?";

    let characters = "";

    if (includeUppercase) characters += upper;
    if (includeLowercase) characters += lower;
    if (includeNumbers) characters += nums;
    if (includeSymbols) characters += sym;

    if (characters === "") {
      alert("Please select at least one option!");
      return;
    }

    let generatedPassword = "";

    for (let i = 0; i < length; i++) {
      const randomIndex = Math.floor(Math.random() * characters.length);
      generatedPassword += characters[randomIndex];
    }

    setPassword(generatedPassword);
  };

  const copyPassword = () => {
  navigator.clipboard.writeText(password);

  alert("Password copied!");
};

  return (
    <div className="w-full max-w-md rounded-3xl border border-white/20 bg-white/10 backdrop-blur-xl shadow-2xl p-8">
      <h1 className="text-3xl font-bold text-white text-center mb-8">
        Password Generator
      </h1>

      {/* Password Display */}
      <div className="bg-white/10 rounded-xl p-4 flex justify-between items-center mb-6">
        <p className="text-white break-all">
          {password || "Click Generate Password"}
        </p>

        <button 
        onClick={copyPassword}
        className="text-cyan-400 hover:text-cyan-300 cursor-grab">
          Copy
        </button>
      </div>

     
      <div className="mb-6">
        <div className="flex justify-between text-white mb-2">
          <span>Password Length</span>
          <span>{length}</span>
        </div>

        <input
          type="range"
          min="4"
          max="30"
          value={length}
          onChange={(e) => setLength(Number(e.target.value))}
          className="w-full"
        />
      </div>

      {/* Checkboxes */}
      <div className="space-y-4 text-white">
        <label className="flex items-center gap-3">
          <input
            type="checkbox"
            checked={includeUppercase}
            onChange={(e) => setIncludeUppercase(e.target.checked)}
          />
          Uppercase
        </label>

        <label className="flex items-center gap-3">
          <input
            type="checkbox"
            checked={includeLowercase}
            onChange={(e) => setIncludeLowercase(e.target.checked)}
          />
          Lowercase
        </label>

        <label className="flex items-center gap-3">
          <input
            type="checkbox"
            checked={includeNumbers}
            onChange={(e) => setIncludeNumbers(e.target.checked)}
          />
          Numbers
        </label>

        <label className="flex items-center gap-3">
          <input
            type="checkbox"
            checked={includeSymbols}
            onChange={(e) => setIncludeSymbols(e.target.checked)}
          />
          Symbols
        </label>
      </div>

      <button
        onClick={generatePassword}
        className="w-full mt-8 bg-cyan-500 hover:bg-cyan-600 text-white font-semibold py-3 rounded-xl transition duration-300"
      >
        Generate Password
      </button>
    </div>
  );
};

export default PasswordDisplay;