import "./globals.css";
import TopHeader from "../components/TopHeader";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import NextTopLoader from "nextjs-toploader";
import PageTransition from "@/components/ui/PageTransition";
import Images from "@/public/images/exports";
export const metadata = {
  title: "BLS Roofing Specialist Ltd",
  description: "Professional roofing specialists in Lincolnshire."
};


export default function RootLayout({ children }) {
  return (
    <html lang="en-GB">
      <body  className="w-screen flex flex-col  h-screen">
         <NextTopLoader
    color="#a6ce39"
    initialPosition={0.08}
    crawlSpeed={200}
    height={3}
    crawl={true}
    showSpinner={false}
    easing="ease"
    speed={200}
    shadow={false}
    zIndex={9999}
  />
        <TopHeader />
        <Navbar />

      
            {children}
        
        
      </body>
    </html>
  );
}