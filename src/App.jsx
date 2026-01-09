import { BrowserRouter } from "react-router-dom";
import Navbar from "./layout/Navbar.jsx";
import Main from "./layout/Main.jsx";
import Footer from "./layout/Footer.jsx";
import "bootstrap/dist/css/bootstrap.min.css";

function App() {
  return (
    <BrowserRouter>
      <div className="bg-dark text-white min-vh-100 d-flex flex-column">
        <Navbar />
        <Main />
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
