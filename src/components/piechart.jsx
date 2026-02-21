import Chart from "react-apexcharts";

function PieChart() {
  const options = {
    labels: ["Your Files", "System"],
    colors: ["#6f42c1", "#0dcaf0"],
  };

  const series = [63, 25];

  return (
    <div className="card shadow-sm border-0">
      <div className="card-body">
        <h6 className="fw-bold mb-3">Your Pie Chart</h6>
        <Chart options={options} series={series} type="pie" height={300} />
      </div>
    </div>
  );
}

export default PieChart;