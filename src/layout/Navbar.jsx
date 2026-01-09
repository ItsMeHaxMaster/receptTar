import { NavLink } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary shadow-sm">
      <div className="container-fluid px-4">
        <span className="navbar-brand fw-bold fs-4">☕ Recipe Collection</span>
        <ul className="navbar-nav ms-auto">
          <li className="nav-item">
            <NavLink
              to="/"
              className={({ isActive }) =>
                isActive
                  ? "nav-link text-white fw-bold border-bottom border-2 border-warning"
                  : "nav-link text-white-50"
              }
            >
              Home
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink
              to="/recipes"
              className={({ isActive }) =>
                isActive
                  ? "nav-link text-white fw-bold border-bottom border-2 border-warning"
                  : "nav-link text-white-50"
              }
            >
              Recipes
            </NavLink>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
