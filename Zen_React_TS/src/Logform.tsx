import React, { useState } from "react";

interface LogFormProps {
  expectedUsername: string;
  expectedEmail?: string;
}

function LogForm({ expectedUsername }: LogFormProps) {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(false);

    if (!username) return setError("Username is required");
    if (username !== expectedUsername) return setError("Username does not match expected value");

    if (!email) return setError("Email is required");
    if (expectedEmail && email !== expectedEmail) return setError("Email does not match expected value");

    if (!password) return setError("Password is required");

    // password validation: at least 8 characters, at least one number, at least one special character
    const pwdRegex = /^(?=.*[0-9])(?=.*[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]).{8,}$/;
    if (!pwdRegex.test(password)) return setError("Password must be at least 8 characters, include 1 number and 1 special character");

    // If all validations pass, set success to true
    setSuccess(true);
  };

  return (
    <div style={{ maxWidth: 400, margin: 12 }}>
      <h3>Login</h3>
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: 8 }}>
          <label>
            Username:
            <input value={username} onChange={(e) => setUsername(e.target.value)} />
          </label>
        </div>

        <div style={{ marginBottom: 8 }}>
          <label>
            Email:
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
          </label>
        </div>

        <div style={{ marginBottom: 8 }}>
          <label>
            Password:
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
          </label>
        </div>

        {error && <div style={{ color: "red", marginBottom: 8 }}>{error}</div>}
        {success && <div style={{ color: "green", marginBottom: 8 }}>Login successful</div>}

        <button type="submit">Login</button>
      </form>
    </div>
  );
}

export default LogForm;
