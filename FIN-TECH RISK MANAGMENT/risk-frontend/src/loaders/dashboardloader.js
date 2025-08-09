export const dashboardLoader = async () => {
  const response = await fetch("http://localhost:5000/api/dashboard", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
  });

  if (!response.ok) {
    throw new Error("Failed to fetch dashboard data");
  }
  return response.json(); 
};
