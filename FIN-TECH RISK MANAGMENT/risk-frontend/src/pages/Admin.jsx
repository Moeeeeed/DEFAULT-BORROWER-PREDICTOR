import { useState } from "react";

export default function Admin() {
  const [threshold, setThreshold] = useState("");
  const [borrowerToRemove, setBorrowerToRemove] = useState("");
  const [adminEmail, setAdminEmail] = useState("");
  const [adminPassword, setAdminPassword] = useState("");

  const submitThreshold = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch("http://localhost:5000/api/threshold", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ threshold: parseFloat(threshold) }),
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.msg || "Failed to set threshold");
      alert(data.msg);
    } catch (error) {
      console.error("Error:", error.message);
      alert(error.message);
    }
  };

  const handleRemoveBorrower = async () => {
    if (!borrowerToRemove.trim()) {
      alert("Please enter a borrower name");
      return;
    }

    try {
      const response = await fetch("http://localhost:5000/api/remove-borrower", {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ username: borrowerToRemove }),
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Failed to delete borrower");
      
      alert(data.msg);
      setBorrowerToRemove("");
    } catch (error) {
      console.error("Error:", error.message);
      alert(error.message);
    }
  };

  const handleAddAdmin = () => {
    alert(`Admin added: ${adminEmail}`);
  };

  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center p-6">
      <h1 className="text-3xl font-bold text-green-700 mb-6">Admin Panel</h1>

      {/* Set Threshold Form */}
      <form onSubmit={submitThreshold} className="bg-white shadow-md rounded-lg p-6 mb-6 w-full max-w-md">
        <label className="block text-sm font-medium mb-2 text-gray-700">
          Set Threshold (0.0 to 1.0):
        </label>
        <input
          type="number"
          step="0.01"
          min="0"
          max="1"
          placeholder="Enter threshold"
          value={threshold}
          onChange={(e) => setThreshold(e.target.value)}
          className="w-full border border-gray-300 rounded px-3 py-2 mb-4 focus:outline-none focus:ring-2 focus:ring-green-500"
          required
        />
        <button
          type="submit"
          className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded"
        >
          Set Threshold
        </button>
      </form>

      {/* Remove Borrower */}
      <div className="bg-white shadow-md rounded-lg p-6 mb-6 w-full max-w-md">
        <input
          type="text"
          placeholder="Enter borrower name to remove"
          value={borrowerToRemove}
          onChange={(e) => setBorrowerToRemove(e.target.value)}
          className="w-full border border-gray-300 rounded px-3 py-2 mb-4 focus:outline-none focus:ring-2 focus:ring-red-400"
        />
        <button
          onClick={handleRemoveBorrower}
          className="w-full bg-red-500 hover:bg-red-600 text-white font-semibold py-2 px-4 rounded"
        >
          Remove Borrower
        </button>
      </div>

     
    </div>
  );
}