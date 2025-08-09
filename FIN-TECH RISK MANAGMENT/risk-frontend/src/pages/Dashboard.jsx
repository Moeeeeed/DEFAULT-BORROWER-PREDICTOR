import { useLoaderData } from "react-router-dom";
import { Pie } from "react-chartjs-2";
import ReactApexChart from "react-apexcharts";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

export default function Dashboard() {
  const data = useLoaderData();

  if (!data || !data.boxPlot) {
    return (
      <div className="flex items-center justify-center h-screen text-xl">
        Loading dashboard data...
      </div>
    );
  }

  const boxPlotSeries = [
    {
      type: "boxPlot",
      data: [
        {
          x: "Loan Amounts",
          y: [
            data.boxPlot.min,
            data.boxPlot.fq,
            data.boxPlot.median,
            data.boxPlot.sq,
            data.boxPlot.max,
          ],
        },
      ],
    },
  ];

  const boxPlotOptions = {
    chart: { type: "boxPlot", height: 350, background: "transparent" },
    title: { text: "Loan Amount Distribution", align: "left" },
    xaxis: { type: "category" },
    plotOptions: {
      boxPlot: { colors: { upper: "#000000", lower: "#008000" } },
    },
  };

  const pieData = {
    labels: ["Default", "Non-Default"],
    datasets: [
      {
        label: "Loan Default Distribution",
        data: [data?.pieChart?.Default || 0, data?.pieChart?.NonDefault || 0],
        backgroundColor: ["#000000", "#008000"],
        hoverOffset: 10,
      },
    ],
  };

  const scatterSeries = [
    {
      name: "Loan Data",
      data: data.scatterPoints.map(([x, y]) => ({ x, y })),
    },
  ];

  const scatterOptions = {
    chart: { height: 350, type: "scatter", background: "transparent", toolbar: { show: true } },
    xaxis: { title: { text: "EMI" } },
    yaxis: { title: { text: "Default (1 = Yes, 0 = No)" } },
    markers: { size: 5, colors: ["#00FF00"], strokeColor: "#000000", strokeWidth: 1 },
    title: { text: "Scatter Plot of EMI vs Default", align: "left" },
  };

  return (
    <div className="w-full min-h-screen bg-white p-6">
      <div className="text-5xl tracking-widest text-black underline font-bold italic text-center my-6">
        DASHBOARD
      </div>

      {/* Pie Chart */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
        <div className="p-6 rounded shadow flex flex-col items-center">
          <h2 className="text-2xl font-bold mb-4">Default vs Non-Default</h2>
          <div className="w-64 h-64">
            <Pie data={pieData} />
          </div>
        </div>
        <div className="p-6 rounded shadow bg-green-100">
          <h3 className="text-xl font-semibold mb-2">Chart Data</h3>
          <p className="text-gray-700">Default Count: {data?.pieChart?.Default || 0}</p>
          <p className="text-gray-700">Non-Default Count: {data?.pieChart?.NonDefault || 0}</p>
        </div>
      </div>

      {/* Box Plot */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center mt-8">
        <div className="p-6 rounded shadow">
          <h2 className="text-2xl font-bold mb-4">Loan Amount Box Plot</h2>
          <ReactApexChart
            options={boxPlotOptions}
            series={boxPlotSeries}
            type="boxPlot"
            height={350}
          />
        </div>
        <div className="p-6 rounded shadow bg-green-100">
          <h3 className="text-xl font-semibold mb-2">Chart Data</h3>
          <p>Min: {data.boxPlot.min}</p>
          <p>First Quartile (Q1): {data.boxPlot.fq}</p>
          <p>Median: {data.boxPlot.median}</p>
          <p>Third Quartile (Q3): {data.boxPlot.sq}</p>
          <p>Max: {data.boxPlot.max}</p>
        </div>
      </div>

      {/* Scatter Plot */}
      <div className="mt-8 p-6 rounded shadow">
        <h2 className="text-2xl font-bold mb-4">EMI vs Predicted Default</h2>
        <ReactApexChart
          options={scatterOptions}
          series={scatterSeries}
          type="scatter"
          height={350}
        />
        <div className="mt-4 p-4 bg-green-100 rounded">
          <h3 className="text-xl font-semibold mb-2">Chart Data</h3>
          <p>Total Points: {data.scatterPoints.length}</p>
          <p>Sample Point 1: EMI = {data.scatterPoints[0]?.[0]}, Default = {data.scatterPoints[0]?.[1]}</p>
          <p>Sample Point 2: EMI = {data.scatterPoints[1]?.[0]}, Default = {data.scatterPoints[1]?.[1]}</p>
        </div>
      </div>
    </div>
  );
}
