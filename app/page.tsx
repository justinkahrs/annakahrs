import Home from "@/components/Home";
import SelectedWork from "@/components/SelectedWork";
import PortfolioAbout from "@/components/PortfolioAbout";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { dmSans, playfair } from "@/utils/fonts";


export default function App() {
  return (
    <div className={`${dmSans.className} ${playfair.variable} antialiased bg-[var(--background)]`}>
      <Nav />
      <main className="mx-auto flex min-h-screen w-full flex-col pt-[60px]">
        <Home />
        <SelectedWork />
        <PortfolioAbout />
      </main>
      <Footer />
    </div>
  );
}
