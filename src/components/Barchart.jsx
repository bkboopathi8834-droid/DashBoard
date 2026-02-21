import Chart from "react-apexcharts";

function BarChart() {
  const options = {
    chart: { id: "bar-chart" },
    xaxis: {
      categories: ["17", "18", "19", "20", "21", "22", "23"],
    },
    colors: ["#0d6efd"],
  };

  const series = [
    {
      name: "Revenue",
      data: [20, 40, 35, 50, 49, 60, 70],
    },
  ];

  return (
    <div className="card shadow-sm border-0">
      <div className="card-body">
        <h6 className="fw-bold mb-3">Weekly Revenue</h6>
        <Chart options={options} series={series} type="bar" height={300} />
      </div>
    </div>
  );
}

export default BarChart;