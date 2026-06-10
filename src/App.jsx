import Footer from "./components/Footer";
import Header from "./components/Header";
import Hero from "./components/Hero";

export default function App() {
  return (
    <div className="flex flex-col bg-black font-jakarta text-white text-center">
      <Header />
      <Hero />
      <Footer />
    </div>
  );
}
