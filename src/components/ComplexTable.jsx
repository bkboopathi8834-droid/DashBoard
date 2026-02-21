function ComplexTable() {
  return (
    <div className="card shadow-sm border-0">
      <div className="card-body">
        <h6 className="fw-bold mb-3">Complex Table</h6>

        <table className="table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Status</th>
              <th>Date</th>
              <th>Progress</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Marketplace</td>
              <td><span className="badge bg-success">Approved</span></td>
              <td>24 Jan 2021</td>
              <td>
                <div className="progress" style={{ height: "6px" }}>
                  <div className="progress-bar bg-primary" style={{ width: "70%" }}></div>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default ComplexTable;