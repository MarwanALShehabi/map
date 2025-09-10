import dynamic from "next/dynamic";
import "leaflet/dist/leaflet.css";
import Header from "./components/header";
import Footer from "./components/footer";
const Map = dynamic(() => import("../pages/components/MapWithSidebar"), {
  ssr: false,
});

export default function Home() {
  return (
    <div>
      <Header />
      <Map />
      <Footer />
    </div>
  );
}
