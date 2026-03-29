import { Link } from "react-router";
import DarkMode from "./DarkMode";

const Navbar = () => {
  return (
    <header className="w-full dark:bg-emerald-500 bg-amber-50">
      <nav className="mx-auto max-w-7xl px-6 py-4 flex items-center justify-between">
        <h2 className="text-lg font-medium text-black dark:text-amber-50">
          Royal Academy
        </h2>
        <ul className="flex justify-between items-center gap-5">
          <Link to="/">
            <li className="dark:text-red-500 text-black">Home </li>
          </Link>
          <Link to="/about">
            <li className="dark:text-red-500 text-black">About</li>
          </Link>
          <li className="dark:text-red-500 text-black">Portfolio</li>
          <li className="dark:text-red-500 text-black">Services</li>
          <li className="dark:text-red-500 text-black">Contact</li>
        </ul>

        <DarkMode />
      </nav>
    </header>
  );
};

export default Navbar;
