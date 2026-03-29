import { Routes } from "react-router";
import { Route } from "react-router";
import Home from "../components/Home/Home";
import Root from "../layout/Root";
import About from "../components/About/About";

const Router = () => {
  return (
    <Routes>
      <Route path="/" element={<Root />}>
        <Route index element={<Home />} />
        <Route path="/about" element={<About />} />
      </Route>
    </Routes>
  );
};

export default Router;
