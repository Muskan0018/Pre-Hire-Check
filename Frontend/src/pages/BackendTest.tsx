import { useState } from "react";

function BackendTest() {
  const [response, setResponse] = useState("");

  const handleTest = async () => {
    try {
      const res = await fetch("http://localhost:8080/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          linkedInUrl: "https://linkedin.com/in/test",
          githubUrl: "https://github.com/test",
          company: "Google",
        }),
      });

      if (!res.ok) throw new Error("Request failed");
      const data = await res.json();
      setResponse(JSON.stringify(data, null, 2));
    } catch (err) {
      console.error(err);
      setResponse("Error contacting backend!");
    }
  };

  return (
    <div style={{ padding: "2rem" }}>
      <h2>🔗 Test Backend Connection</h2>
      <button
        onClick={handleTest}
        style={{
          background: "#007bff",
          color: "white",
          padding: "0.5rem 1rem",
          borderRadius: "5px",
          border: "none",
          cursor: "pointer",
        }}
      >
        Send Request
      </button>

      <pre style={{ marginTop: "1rem", background: "#f4f4f4", padding: "1rem" }}>
        {response}
      </pre>
    </div>
  );
}

export default BackendTest;
