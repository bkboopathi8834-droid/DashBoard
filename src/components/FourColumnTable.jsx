function FourColumnTable() {
  return (
    <div className="card shadow-sm border-0">
      <div className="card-body">
        <h6 className="fw-bold mb-3">4 Column Table</h6>

        <table className="table">
          <thead>
            <tr>
              <th>Name</th>
              <th>%</th>
              <th>Qty</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Marketplace</td>
              <td>17.5%</td>
              <td>2458</td>
              <td>24 Jan 2021</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default FourColumnTable;