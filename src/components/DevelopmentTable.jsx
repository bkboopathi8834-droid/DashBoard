function DevelopmentTable() {
  const data = [
    { name: "Marketplace", date: "12 Jan 2021", progress: 75 },
    { name: "Venus PRO", date: "21 Feb 2021", progress: 35 },
    { name: "Venus DS", date: "13 Mar 2021", progress: 25 },
  ];

  return (
    <div className="card shadow-sm border-0">
      <div className="card-body">
        <h6 className="fw-bold mb-3">Development Table</h6>

        <div className="table-responsive">
          <table className="table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Date</th>
                <th>Progress</th>
              </tr>
            </thead>
            <tbody>
              {data.map((item, index) => (
                <tr key={index}>
                  <td>{item.name}</td>
                  <td>{item.date}</td>
                  <td>
                    <div className="progress" style={{ height: "6px" }}>
                      <div
                        className="progress-bar bg-primary"
                        style={{ width: `${item.progress}%` }}
                      ></div>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </div>
    </div>
  );
}

export default DevelopmentTable;