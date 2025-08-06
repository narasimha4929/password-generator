import { useState, useCallback ,useEffect,useRef} from "react";

function App() {
  const [length, setLength] = useState(12);
  const [numAllowed, setNumAllowed] = useState(true);
  const [symAllowed, setSymAllowed] = useState(true);
  const [charAllowed, setCharAllowed] = useState(true); // letters (both cases)
  const [password, setPassword] = useState("");

  const passwordref = useRef(null)

  const generatePassword = useCallback(() => {
    let pass = "";
    let charSet = "";

    if (charAllowed) {
      charSet += "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
    }
    if (numAllowed) {
      charSet += "0123456789";
    }
    if (symAllowed) {
      charSet += "!@#$%^&*()_-+=~{}[]|:;<>,.?/";
    }

    if (charSet.length === 0) {
      setPassword("");
      return;
    }

    for (let i = 0; i < length; i++) {
      const index = Math.floor(Math.random() * charSet.length);
      pass += charSet.charAt(index);
    }
    setPassword(pass);
  }, [length, numAllowed, symAllowed, charAllowed]);

  const copyclipboard = ()=>{
    window.navigator.clipboard.writeText(password)
    passwordref.current?.select()
  }

  useEffect(()=>{
    generatePassword();
  },[length,
    numAllowed,
    charAllowed])

  return (
    <div
      style={{
        maxWidth: 400,
        margin: "40px auto",
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
        boxShadow: "0 8px 16px rgba(0,0,0,0.1)",
        borderRadius: 12,
        padding: 30,
        backgroundColor: "#f9fafb",
      }}
    >
      <h1 style={{ textAlign: "center", color: "#333", marginBottom: 20 }}>
        Password Generator
      </h1>

      <div
        style={{
          display: "flex",
          marginBottom: 20,
          gap: 10,
        }}
      >
        <input
          type="text"
          value={password}
          placeholder="Your password will appear here"
          readOnly
          ref = {passwordref}
          style={{
            flexGrow: 1,
            fontSize: 18,
            padding: "10px 12px",
            borderRadius: 8,
            border: "1.5px solid #ccc",
            fontFamily: "monospace",
            backgroundColor: "#fff",
            color: password ? "#222" : "#999",
            userSelect: "all",
          }}
        />
        <button
          onClick={
              copyclipboard}
          disabled={!password}
          style={{
            backgroundColor: password ? "#4f46e5" : "#a5b4fc",
            border: "none",
            borderRadius: 8,
            color: "#fff",
            fontWeight: "600",
            cursor: password ? "pointer" : "not-allowed",
            padding: "10px 20px",
            transition: "background-color 0.3s ease",
          }}
          aria-label="Copy password to clipboard"
        >
          Copy
        </button>
      </div>

      <div style={{ marginBottom: 20 }}>
        <label
          htmlFor="length"
          style={{
            fontWeight: "600",
            color: "#555",
            display: "block",
            marginBottom: 6,
          }}
        >
          Password Length: <strong>{length}</strong>
        </label>
        <input
          type="range"
          min={6}
          max={64}
          id="length"
          value={length}
          onChange={(e) => setLength(Number(e.target.value))}
          style={{ width: "100%" }}
        />
      </div>

      <div
        style={{
          marginBottom: 30,
          display: "flex",
          flexDirection: "column",
          gap: 12,
        }}
      >
        <label style={{ userSelect: "none" }}>
          <input
            type="checkbox"
            checked={charAllowed}
            onChange={() => setCharAllowed((prev) => !prev)}
            style={{ marginRight: 8 }}
          />
          Include Letters (A-Z, a-z)
        </label>

        <label style={{ userSelect: "none" }}>
          <input
            type="checkbox"
            checked={numAllowed}
            onChange={() => setNumAllowed((prev) => !prev)}
            style={{ marginRight: 8 }}
          />
          Include Numbers (0-9)
        </label>

        <label style={{ userSelect: "none" }}>
          <input
            type="checkbox"
            checked={symAllowed}
            onChange={() => setSymAllowed((prev) => !prev)}
            style={{ marginRight: 8 }}
          />
          Include Symbols (e.g. !@#$%)
        </label>
      </div>

      <button
        onClick={generatePassword}
        style={{
          width: "100%",
          padding: "12px 0",
          fontSize: 18,
          backgroundColor: "#4f46e5",
          color: "white",
          fontWeight: 600,
          border: "none",
          borderRadius: 10,
          cursor: "pointer",
          transition: "background-color 0.3s ease",
        }}
        aria-label="Generate password"
      >
        Generate Password
      </button>
    </div>
  );
}

export default App;
