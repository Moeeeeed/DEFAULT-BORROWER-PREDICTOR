import { useState } from "react";

export default function Addborrowers() {
  const [formData, setFormData] = useState({
    borrowerName: "",
    loanAmount: "",
    loanTerm: "",
    monthlyIncome: "",
    creditHistory: "",
    interestRate: "",
    employmentStatus: ""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch("http://localhost:5000/api/addborrowers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (!response.ok) {
        alert("Some error in the backend server");
        throw new Error("API response error");
      }

      alert("The Borrower is successfully added");
    } catch (err) {
      alert("Server error");
    }
  };

  return (
    <div className="h-full bg-white p-8">
      <div className="text-center text-green-700 text-5xl mb-8">
        <h1>ADD BORROWER</h1>
      </div>

      <form
        onSubmit={handleSubmit}
        className="flex justify-center p-6 bg-white"
      >
        <div className="flex flex-col gap-6 w-full max-w-md">
          {/* Name */}
          <label className="flex flex-col gap-1">
            <span className="text-black font-medium">Name</span>
            <input
              name="borrowerName"
              value={formData.borrowerName}
              onChange={handleChange}
              className="bg-white p-2 rounded border border-green-500 focus:outline-none focus:ring-2 focus:ring-green-600"
              required
              placeholder="Borrower Name"
            />
          </label>

          {/* Loan Amount */}
          <label className="flex flex-col gap-1">
            <span className="text-green-700 font-medium">Loan Amount</span>
            <input
              name="loanAmount"
              value={formData.loanAmount}
              onChange={handleChange}
              className="bg-white p-2 rounded border border-green-500 focus:outline-none focus:ring-2 focus:ring-green-600"
              required
              placeholder="Loan Amount"
            />
          </label>

          {/* Loan Term */}
          <label className="flex flex-col gap-1">
            <span className="text-green-700 font-medium">Loan Term</span>
            <input
              name="loanTerm"
              value={formData.loanTerm}
              onChange={handleChange}
              className="bg-white p-2 rounded border border-green-500 focus:outline-none focus:ring-2 focus:ring-green-600"
              required
              placeholder="Loan Term"
            />
          </label>

          {/* Monthly Income */}
          <label className="flex flex-col gap-1">
            <span className="text-green-700 font-medium">Monthly Income</span>
            <input
              name="monthlyIncome"
              value={formData.monthlyIncome}
              onChange={handleChange}
              className="bg-white p-2 rounded border border-green-500 focus:outline-none focus:ring-2 focus:ring-green-600"
              required
              placeholder="Monthly Income"
            />
          </label>

          {/* Credit History */}
          <label className="flex flex-col gap-1">
            <span className="text-green-700 font-medium">Credit-Status</span>
            <select
              name="creditHistory"
              value={formData.creditHistory}
              onChange={handleChange}
              className="bg-white p-2 rounded border border-green-500 text-black appearance-none focus:outline-none focus:ring-2 focus:ring-green-600"
              required
            >
              <option value="" disabled>
                Credit History
              </option>
              <option value="Good">Good</option>
              <option value="Excellent">Excellent</option>
              <option value="Poor">Poor</option>
            </select>
          </label>

          {/* Interest Rate */}
          <label className="flex flex-col gap-1">
            <span className="text-green-700 font-medium">Interest Rate</span>
            <input
              name="interestRate"
              value={formData.interestRate}
              onChange={handleChange}
              className="bg-white p-2 rounded border border-green-500 focus:outline-none focus:ring-2 focus:ring-green-600"
              required
              placeholder="Interest Rate"
            />
          </label>

          {/* Employment Status */}
          <label className="flex flex-col gap-1">
            <span className="text-green-700 font-medium">Employment Status</span>
            <select
              name="employmentStatus"
              value={formData.employmentStatus}
              onChange={handleChange}
              className="bg-white p-2 rounded border border-green-500 text-black appearance-none focus:outline-none focus:ring-2 focus:ring-green-600"
              required
            >
              <option value="" disabled>
                -- Select Employment Status --
              </option>
              <option value="Salaried">Salaried</option>
              <option value="Unemployed">Unemployed</option>
              <option value="Self-Employed">Self-Employed</option>
            </select>
          </label>

          {/* Submit */}
          <button
            type="submit"
            className="bg-green-600 text-white py-2 px-4 rounded hover:bg-green-700 transition-colors mt-4"
          >
            Add Borrower
          </button>
        </div>
      </form>
    </div>
  );
}
