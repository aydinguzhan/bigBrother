import "./App.css";
import Maps from "./components/Maps";
import "leaflet/dist/leaflet.css";
import { usePharmacy } from "./utils/hooks/usePharmachy";
import { useState } from "react";
import { PAGE } from "./utils/config/page";
import Room from "./components/Room";
import Navigation from "./components/Global/Navigation";
import Dashboard from "./pages/Dashboard";

function App() {
  const { pharmacies, loading, error } = usePharmacy("eczane lefkoşa");
  const [page, setPage] = useState(PAGE.MAIN);

  return (
    <>
      <Navigation setPage={setPage} />
      <div className="flex flex-col min-h-screen w-full">
        {loading ? (
          // Loader responsive
          <div className="flex-1 flex items-center justify-center p-4">
            <div className="loader w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24"></div>
          </div>
        ) : (
          <div className="flex-1 w-full p-2 sm:p-4 md:p-6">
            {page === PAGE.MAIN && <Dashboard />}
            {page === PAGE.KKTC && <Maps pharmacies={pharmacies} />}
            {page === PAGE.ROOM && <Room />}
          </div>
        )}
      </div>
    </>
  );
}

export default App;
