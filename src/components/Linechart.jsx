import Chart from "react-apexcharts";

function LineChart() {
  const options = {
    chart: { id: "line-chart" },
    xaxis: {
      categories: ["Sep", "Oct", "Nov", "Dec", "Jan", "Feb"],
    },
    stroke: { curve: "smooth" },
    colors: ["#6f42c1"],
  };

  const series = [
    {
      name: "Revenue",
      data: [30, 40, 35, 50, 49, 60],
    },
  ];

  return (
    <div className="card shadow-sm border-0">
      <div className="card-body">
        <h6 className="fw-bold mb-3">Total Spent</h6>
        <Chart options={options} series={series} type="line" height={300} />
      </div>
    </div>
  );
}

export default LineChart;