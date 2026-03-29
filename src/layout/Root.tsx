import { Outlet } from "react-router";
import Navbar from "../components/Navbar/Navbar";

const Root = () => {
  return (
    <main>
      <div>
        <Navbar />
        <Outlet />
      </div>
    </main>
  );
};

export default Root;
