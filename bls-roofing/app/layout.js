import "./globals.css";
import TopHeader from "../components/TopHeader";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";


export const metadata = {
  title: "BLS Roofing Specialist Ltd",
  description: "Professional roofing specialists in Lincolnshire."
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-GB">
      <body  className="w-screen flex flex-col  h-screen">
        <TopHeader />
        <Navbar />

        {children}

        <Footer />
      </body>
    </html>
  );
}