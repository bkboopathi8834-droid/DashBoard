import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import DevelopmentTable from "../components/DevelopmentTable";
import CheckTable from "../components/CheckTable";
import FourColumnTable from "../components/FourColumnTable";
import ComplexTable from "../components/ComplexTable";

function Tables() {
  return (
    <div className="container-fluid">
      <div className="row">
        {/* Sidebar */}
        <div className="col-lg-2 d-none d-lg-block">
          <Sidebar />
        </div>

        {/* Content */}
        <div className="col-lg-10 col-12 p-4 bg-light min-vh-100">
          
          {/* Top Section with Button */}
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h4 className="fw-bold">Tables</h4>
            <button className="btn btn-primary">
              + Add Table
            </button>
          </div>

          {/* First Row */}
          <div className="row g-3">
            <div className="col-lg-6">
              <DevelopmentTable />
            </div>
            <div className="col-lg-6">
              <CheckTable />
            </div>
          </div>

          {/* Second Row */}
          <div className="row g-3 mt-2">
            <div className="col-lg-6">
              <FourColumnTable />
            </div>
            <div className="col-lg-6">
              <ComplexTable />
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

export default Tables;