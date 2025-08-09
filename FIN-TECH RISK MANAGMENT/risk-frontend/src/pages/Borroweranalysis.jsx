import { useState } from "react";

export default function BorrowerSearch() {
  const [name, setName] = useState("");
  const [borrowerData, setBorrowerData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleSearch = async () => {
    if (!name.trim()) {
      setMessage("Please enter a borrower name.");
      return;
    }

    setLoading(true);
    setMessage("");
    setBorrowerData(null);

    try {
    const res = await fetch(`http://localhost:5000/api/borrowers?name=${encodeURIComponent(name)}`);
 if (!res.ok) 
     throw new Error("Borrower not found");

      const data = await res.json();
      setBorrowerData(data);
    } catch (err) {
      setMessage("Bo rrower not found or server error.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="fixed inset-0  flex items-center justify-center"
      
    >
      <div className="bg-white p-6 rounded-xl shadow-2xl w-full max-w-xl border border-green-400">
        <h1 className="text-3xl font-bold text-green-700 mb-6 text-center">
          Borrower Analysis
        </h1>

       {!borrowerData && <div className="flex mb-4">
        
          <input
            type="text"
            placeholder="Enter borrower name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="flex-grow border border-green-400 rounded-l px-4 py-2 text-green-800 outline-none"
          />
          <button
            onClick={handleSearch}
            className="bg-green-600 text-white px-4 py-2 rounded-r hover:bg-green-700"
          >
            Search
          </button>
        </div>}

        {loading && <p className="text-green-600 text-sm">Loading...</p>}
        {message && <p className="text-red-600 text-sm">{message}</p>}

        {borrowerData && (
          <div className="mt-4 bg-green-50 p-4 rounded-lg border border-green-300">
            <p><strong>Name:</strong> {borrowerData.Name}</p>
            <p><strong>Loan Amount:</strong> Rs {borrowerData.LoanAmount}</p>
            <p><strong>Interest Rate:</strong> {borrowerData.InterestRate}%</p>
            <p><strong>Loan Term:</strong> {borrowerData.LoanTerm} months</p>
            <p><strong>EMI (EQUATED MONTHLY INCOME):</strong> Rs {Math.round(borrowerData.EMI
            )}</p>
            <p><strong>GET DEFAULT OR NOT ? :</strong> {borrowerData.Default===1?"NOT DEFAULT":"DEFAULT " }</p>
          </div>
        )}
      </div>
    </div>
  );
}
