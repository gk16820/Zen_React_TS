import { useState } from "react";

function Form1() {
  const [email, setEmail] = useState<string>("");
  const [error, setError] = useState<string>("");
  const [accepted, setAccepted] = useState<boolean>(false);
  const [hovered, setHovered] = useState<boolean>(false);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    console.log("submitted the email", email);
  }

  function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
    setEmail(event.target.value);
  }

  function handleBlur(event: React.FocusEvent<HTMLInputElement>) {
    if (!event.target.value.includes("@")) {
      setError("invalid email please enter valid email, admin@gmail.com");
    } else {
      setError("");
    }
  }

  function handlecheckbox(event: React.ChangeEvent<HTMLInputElement>) {
    setAccepted(event.target.checked);
  }

  function handleMouseEnter(_event: React.MouseEvent<HTMLDivElement>) {
    setHovered(true);
  }

  function handleMouseLeave(_event: React.MouseEvent<HTMLDivElement>) {
    setHovered(false);
  }

  return (
    <>
      <div
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        style={{
          padding: "20px",
          background: hovered ? "skyblue" : "orange",
        }}
      >
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Enter the username"
            value={email}
            onChange={handleChange}
            onBlur={handleBlur}
          />

          {error && <p style={{ color: "red" }}>{error}</p>}

          <input
            type="checkbox"
            checked={accepted}
            onChange={handlecheckbox}
          />

          <p>{accepted ? "Accepted" : "Not accepted"}</p>

          <button type="submit">
            Submit
          </button>
        </form>
      </div>
    </>
  );
}

export default Form1;
