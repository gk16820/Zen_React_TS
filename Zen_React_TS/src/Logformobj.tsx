import React, { useState } from "react";

interface LogFormObjProps {
  expectedUsername: string;
}

interface FormState {
  username: string;
  password: string;
}

function LogFormObj({ expectedUsername }: LogFormObjProps) {
  const [form, setForm] = useState<FormState>({ username: "", password: "" });
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(false);

    if (!form.username) return setError("Username is required");
    if (form.username !== expectedUsername) return setError("Username does not match expected value");
    if (!form.password) return setError("Password is required");

    setSuccess(true);
  };

  return (
    <div style={{ maxWidth: 420, margin: 12 }}>
      <h3>Login (object state)</h3>
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: 8 }}>
          <label>
            Username:
            <input name="username" value={form.username} onChange={handleChange} />
          </label>
        </div>

        <div style={{ marginBottom: 8 }}>
          <label>
            Password:
            <input name="password" type="password" value={form.password} onChange={handleChange} />
          </label>
        </div>

        {error && <div style={{ color: "red", marginBottom: 8 }}>{error}</div>}
        {success && <div style={{ color: "green", marginBottom: 8 }}>Login successful</div>}

        <button type="submit">Login</button>
      </form>
    </div>
  );
}

export default LogFormObj;
