
import { useLoaderData } from "react-router-dom";

export default function RiskAnalysis() {
  const data = useLoaderData();
  
  return (
    <div className="font-sans p-5 bg-opacity-70 rounded-lg">
      <h2 className="text-center text-black mb-5 text-2xl font-bold">Borrower Risk Analysis</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* Low Risk Users */}
        <div className="bg-white rounded-lg border border-black">
          <h3 className="text-center py-3 text-black font-bold">Low Risk (Probability ≤ 0.5)</h3>
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-green-100 border-b border-black">
                <th className="p-3 text-left font-bold">Name</th>
                <th className="p-3 text-left font-bold">Default Probability</th>
              </tr>
            </thead>
            <tbody>
              {data.userdef.map(user => (
                <tr 
                  key={user._id} 
                  className="border-b border-black hover:bg-green-100"
                >
                  <td className="p-3 font-semibold">{user.Name}</td>
                  <td className="p-3 font-semibold">{(user.DefaultProbability * 100).toFixed(2)}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* High Risk Users */}
        <div className="bg-white rounded-lg border border-black">
          <h3 className="text-center py-3 text-black font-bold"><p>High Risk (Probability gt 0.5)</p></h3>
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-red-100 border-b border-black">
                <th className="p-3 text-left font-bold">Name</th>
                <th className="p-3 text-left font-bold">Default Probability</th>
              </tr>
            </thead>
            <tbody>
              {data.userndef.map(user => (
                <tr 
                  key={user._id} 
                  className="border-b border-black hover:bg-green-100"
                >
                  <td className="p-3 font-semibold">{user.Name}</td>
                  <td className="p-3 font-semibold text-red-600">{(user.DefaultProbability * 100).toFixed(2)}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}