import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import Home1 from "./Home1";
import Home2 from "./Home2";
import Home3 from "./Home3";
import Home4 from "./Home4";

export default function HomeMain() {
  return (
    <div className="app-shell">
      <Navbar />
      <main>
        <Home1 />
        <Home2 />
        <Home3 />
        <Home4 />
      </main>
      <Footer />
    </div>
  );
}
