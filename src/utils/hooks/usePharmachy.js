import { useEffect, useState } from "react";

export const usePharmacy = (query = "eczane lefkoşa") => {
  const [pharmacies, setPharmacies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPharmacies = async () => {
      try {
        setLoading(true);
        const response = await fetch(
          `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(
            query
          )}`
        );

        if (!response.ok) throw new Error("Veri alınamadı");

        const data = await response.json();

        const parsed = data.map((item) => ({
          ad: item.display_name,
          konum: [parseFloat(item.lat), parseFloat(item.lon)],
        }));

        setPharmacies(parsed);
      } catch (err) {
        setError(err.message || "Bilinmeyen hata");
      } finally {
        setLoading(false);
      }
    };

    fetchPharmacies();
  }, [query]);

  return { pharmacies, loading, error };
};
