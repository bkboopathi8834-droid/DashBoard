function CheckTable() {
  const data = [
    { name: "Marketplace", percent: "17.5%", qty: 2458 },
    { name: "Venus PRO", percent: "10.8%", qty: 1485 },
    { name: "Uranus Kit", percent: "21.3%", qty: 1024 },
  ];

  return (
    <div className="card shadow-sm border-0">
      <div className="card-body">
        <h6 className="fw-bold mb-3">Check Table</h6>

        <div className="table-responsive">
          <table className="table">
            <thead>
              <tr>
                <th></th>
                <th>Name</th>
                <th>%</th>
                <th>Qty</th>
              </tr>
            </thead>
            <tbody>
              {data.map((item, index) => (
                <tr key={index}>
                  <td>
                    <input type="checkbox" />
                  </td>
                  <td>{item.name}</td>
                  <td>{item.percent}</td>
                  <td>{item.qty}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </div>
    </div>
  );
}

export default CheckTable;