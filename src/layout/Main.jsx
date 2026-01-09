import { Route, Routes } from "react-router-dom";
import Home from "../pages/Home.jsx";
import Recipes from "../pages/Recipes.jsx";
import Error from "../pages/Error.jsx";

const Main = () => {
  return (
    <main className="container">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/recipes" element={<Recipes />} />
        <Route path="/*" element={<Error />} />
      </Routes>
    </main>
  );
};

export default Main;
