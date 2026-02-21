import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <div className="bg-white vh-100 p-3 shadow-sm">
      <h5 className="fw-bold mb-4">HORIZON FREE</h5>

      <ul className="nav flex-column">
        <li className="nav-item mb-2">
          <Link to="/" className="nav-link text-dark">
            Dashboard
          </Link>
        </li>

        <li className="nav-item mb-2">
          <Link to="/tables" className="nav-link text-dark">
            Tables
          </Link>
        </li>
      </ul>
    </div>
  );
}

export default Sidebar;