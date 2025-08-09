export  const Riskanalysisloader=async()=>{
const response = await fetch("http://localhost:5000/api/Riskanalysis", {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
  });

  if (!response.ok) {
    throw new Error("Failed to fetch dashboard data");
  }

  return response.json(); 
}