"use client";
import { useState } from 'react';
import '../../../public/styles/form.css';

export default function SignupPage() {
  const [message, setMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();

    const fullName = e.target.fullName.value.trim();
    const email = e.target.email.value.trim();
    const password = e.target.password.value;
    const confirmPassword = e.target.confirmPassword.value;

    if (password !== confirmPassword) {
      setMessage('Passwords do not match.');
      return;
    }

    try {
      const res = await fetch("http://localhost:8000/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ fullName, email, password })
      });

      const data = await res.json();

      if (res.ok) {
        setMessage("Signup successful!");
      } else {
        setMessage(data.message || "Something went wrong.");
      }

    } catch (err) {
      console.error(err);
      setMessage("Network error. Please try again.");
    }
  };

  return (
    <main className="container">
      <header>
        <h1>Welcome to Ember</h1>
        <p className="subtitle">The spark that stays lit between sessions.</p>
      </header>

      <div className="signup-box">
        <h2>Create Your Account</h2>
        <form onSubmit={handleSubmit}>
          <input type="text" name="fullName" placeholder="Full Name" required />
          <input type="email" name="email" placeholder="Email" required />
          <input type="password" name="password" placeholder="Password" required />
          <input type="password" name="confirmPassword" placeholder="Confirm Password" required />
          <button type="submit">Sign Up</button>
          <p id="message">{message}</p>
        </form>
      </div>

      <footer>
        <p>&copy; 2025 Ember. Clinician-first. Security always. Warmth, by design.</p>
      </footer>
    </main>
  );
}
