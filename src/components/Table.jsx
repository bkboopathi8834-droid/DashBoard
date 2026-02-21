function Table() {
  return (
    <div className="card shadow-sm border-0">
      <div className="card-body">
        <h6 className="fw-bold mb-3">Check Table</h6>

        <div className="table-responsive">
          <table className="table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Progress</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Horizon UI PRO</td>
                <td>17.5%</td>
                <td>24 Jan 2021</td>
              </tr>
              <tr>
                <td>Weekly Update</td>
                <td>21.3%</td>
                <td>5 Jan 2021</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Table;