import Footer from "../../src/components/Footer";
import Navbar from "../../src/components/Navbar";
import Page1 from "../../src/How it works/page1";

export default function HowItWorksPage() {
  return (
    <div className="app-shell">
      <Navbar />
      <main>
        <Page1 />
      </main>
      <Footer />
    </div>
  );
}
