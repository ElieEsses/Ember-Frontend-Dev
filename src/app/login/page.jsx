"use client";
import { useState } from 'react';
import '../../../public/styles/form.css';

export default function LoginPage() {
  const [message, setMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();

    const email = e.target.email.value.trim();
    const password = e.target.password.value;

    try {
      const res = await fetch("http://localhost:8000/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
      });

      const data = await res.json();

      if (res.ok) {
        setMessage("Login successful!");
        // Optional: redirect or store token
      } else {
        setMessage(data.message || "Login failed.");
      }
    } catch (err) {
      console.error(err);
      setMessage("Network error. Please try again.");
    }
  };

  return (
    <main className="container">
      <header>
        <h1>Ember</h1>
        <p className="subtitle">The spark that stays lit between sessions.</p>
      </header>

      <div className="signup-box">
        <h2>Log In</h2>
        <form onSubmit={handleSubmit}>
          <input type="email" name="email" placeholder="Email" required />
          <input type="password" name="password" placeholder="Password" required />
          <button type="submit">Log In</button>
          <p id="message">{message}</p>
        </form>
      </div>

      <footer>
        <p>&copy; 2025 Ember. Clinician-first. Security always. Warmth, by design.</p>
      </footer>
    </main>
  );
}
