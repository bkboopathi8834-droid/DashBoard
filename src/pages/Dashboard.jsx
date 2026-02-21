import Sidebar from "../components/Sidebar.jsx";
import Topbar from "../components/Topbar";
import StatCard from '../components/Statecard.jsx'
import LineChart from '../components/Linechart.jsx'
import BarChart from "../components/BarChart";
import PieChart from '../components/piechart.jsx'
import SimpleTable from "../components/Table";

function Dashboard() {
  return (
    <div className="container-fluid">
      <div className="row">
        
        {/* Sidebar */}
        <div className="col-lg-2 d-none d-lg-block">
          <Sidebar />
        </div>

        {/* Main Content */}
        <div className="col-lg-10 col-12 p-4 bg-light min-vh-100">
          <Topbar />

          {/* Stat Cards */}
          <div className="row mt-4 g-3">
            <div className="col-md-3 col-6">
              <StatCard title="Earnings" value="$350.4" />
            </div>
            <div className="col-md-3 col-6">
              <StatCard title="Spend this month" value="$642.39" />
            </div>
            <div className="col-md-3 col-6">
              <StatCard title="Sales" value="$574.34" />
            </div>
            <div className="col-md-3 col-6">
              <StatCard title="Balance" value="$1000" />
            </div>
          </div>

          {/* Charts */}
          <div className="row mt-4 g-3">
            <div className="col-lg-6">
              <LineChart />
            </div>
            <div className="col-lg-6">
              <BarChart />
            </div>
          </div>

          {/* Table + Pie */}
          <div className="row mt-4 g-3">
            <div className="col-lg-8">
              <SimpleTable />
            </div>
            <div className="col-lg-4">
              <PieChart />
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

export default Dashboard;