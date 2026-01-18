import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import LoginPage from "./components/LoginPage";
import "./App.css";

function App() {
  return (
    <>
      <Navbar />
      {/* Aquí es donde aparece el formulario de Login */}
      <LoginPage />
      <Footer />
    </>
  );
}

export default App;
