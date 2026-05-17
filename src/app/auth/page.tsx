"use client";

import { useState } from "react";

export default function AuthPage() {
  const [formData, setFormData] = useState({
    fullName: "",
    dob: "",
    email: "",
    phoneNumber: "",
    password: "",
  });
  const [message, setMessage] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage("Registering...");

    // Send data to our secure server API
    const response = await fetch("/api/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    });

    const result = await response.json();
    if (response.ok) {
      setMessage("Success! Your account is safe and created.");
    } else {
      setMessage(result.error || "Failed to register.");
    }
  };

  return (
    <main className="min-h-screen flex flex-col items-center justify-center pt-24 px-6 relative">
      <div className="border border-[#b8860b]/50 bg-black/80 p-8 w-full max-w-md shadow-[0_0_15px_rgba(184,134,11,0.2)]">
        <h2 className="text-2xl text-[#b8860b] uppercase tracking-[0.2em] mb-6 text-center">Register</h2>
        
        <form onSubmit={handleRegister} className="flex flex-col space-y-4">
          <input type="text" name="fullName" placeholder="Full Name" onChange={handleChange} required className="bg-transparent border-b border-[#b8860b]/50 text-white p-2 focus:outline-none focus:border-[#b8860b]" />
          <input type="date" name="dob" onChange={handleChange} required className="bg-transparent border-b border-[#b8860b]/50 text-white p-2 focus:outline-none focus:border-[#b8860b] [color-scheme:dark]" />
          <input type="email" name="email" placeholder="Email Address" onChange={handleChange} required className="bg-transparent border-b border-[#b8860b]/50 text-white p-2 focus:outline-none focus:border-[#b8860b]" />
          <input type="tel" name="phoneNumber" placeholder="Phone Number" onChange={handleChange} required className="bg-transparent border-b border-[#b8860b]/50 text-white p-2 focus:outline-none focus:border-[#b8860b]" />
          <input type="password" name="password" placeholder="Password" onChange={handleChange} required className="bg-transparent border-b border-[#b8860b]/50 text-white p-2 focus:outline-none focus:border-[#b8860b]" />
          
          <button type="submit" className="mt-6 border border-[#b8860b] text-[#b8860b] py-3 uppercase tracking-widest hover:bg-[#b8860b] hover:text-black transition-colors">
            Secure Sign Up
          </button>
        </form>

        {message && (
          <p className="mt-4 text-center text-sm text-gray-300">{message}</p>
        )}
      </div>
    </main>
  );
}
