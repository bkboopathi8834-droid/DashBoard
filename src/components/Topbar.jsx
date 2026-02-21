function Topbar() {
  return (
    <div className="d-flex justify-content-between align-items-center bg-white p-3 shadow-sm rounded">
      <h4 className="fw-bold">Main Dashboard</h4>

      <input
        type="text"
        className="form-control w-25"
        placeholder="Search..."
      />
    </div>
  );
}

export default Topbar;