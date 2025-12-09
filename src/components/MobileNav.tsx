import { NavLink } from "react-router-dom";
import { FaHome, FaPlusCircle, FaList } from "react-icons/fa";

export default function MobileNav() {
  const navItems = [
    { path: "/dashboard", label: "Dashboard", icon: <FaHome /> },
    { path: "/add", label: "Add", icon: <FaPlusCircle /> },
    { path: "/categories", label: "Categories", icon: <FaList /> },
  ];

  return (
    <nav className="fixed bottom-0 w-full bg-white border-t shadow-inner">
      <ul className="flex justify-around">
        {navItems.map((item) => (
          <li key={item.path}>
            <NavLink
              to={item.path}
              className={({ isActive }) =>
                `flex flex-col items-center justify-center py-2 ${
                  isActive ? "text-blue-600 font-bold" : "text-gray-600"
                }`
              }
            >
              <span className="text-lg">{item.icon}</span>
              <span className="text-xs">{item.label}</span>
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
