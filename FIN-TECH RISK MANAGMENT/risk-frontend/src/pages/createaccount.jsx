import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function CreateAccount() {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [age, setAge] = useState("");

  
const handleSubmit = async (e) => {
  e.preventDefault();

  const data1 = {
    username,
    email,
    password,
    age,
  };

  try {
   const response = await fetch("http://192.168.18.44:5000/auth/api/createaccount", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data1),
    });

    const result = await response.json();

    if (result.status===200) {
      alert("Account created successfully!");
      navigate("/login");
    } else {
      alert("Error: " + result.message);
    }
  } catch (error) {
    console.error("Error submitting form:", error);
    alert("Something went wrong. Please try again.");
  }
};

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md">
        <h1 className="text-3xl font-bold text-green-700 mb-6 text-center">
          Create Account
        </h1>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <label>
            <span className="text-sm text-gray-600">Username</span>
            <input
              required
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter your username"
              className="border p-2 w-full rounded mt-1"
            />
          </label>
          <label>
            <span className="text-sm text-gray-600">Email</span>
            <input
              required
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="border p-2 w-full rounded mt-1"
            />
          </label>
          <label>
            <span className="text-sm text-gray-600">Password</span>
            <input
              required
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Create a password"
              className="border p-2 w-full rounded mt-1"
            />
          </label>
          <label>
            <span className="text-sm text-gray-600">Age</span>
            <input
              required
              type="number"
              value={age}
              onChange={(e) => {
  const value = e.target.value;
  if (Number(value) >= 0) {
    setAge(value);
  }
}}
              placeholder="Enter your age"
              className="border p-2 w-full rounded mt-1"
            />
          </label>

          <button
            type="submit"
            className="bg-green-600 text-white p-2 rounded hover:bg-green-700 transition"
          >
            Create Account
          </button>

          <p className="text-sm text-center mt-2">
            Already have an account?{" "}
            <span
              className="text-green-700 hover:underline cursor-pointer"
              onClick={() => navigate("/login")}
            >
              Login here
            </span>
          </p>
        </form>
      </div>
    </div>
  );
}
