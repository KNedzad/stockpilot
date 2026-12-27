import { NavLink } from "react-router";

export function Sidebar() {
  return (
    <nav className="sidebar">
      <ul>
        <li>
          <NavLink to="/" end>
            Dashboard
          </NavLink>
        </li>

        <li>
          <NavLink to="/products">
            Products
          </NavLink>
        </li>

        <li>
          <NavLink to="/categories">
            Categories
          </NavLink>
        </li>
      </ul>
    </nav>
  );
}
  

