import React from "react";
import { LineChart } from "../components/Dashboard/LineChart";
import { Zoomable } from "../components/Dashboard/Zoomable";
import { Donat } from "../components/Dashboard/Donat";
import Rounded from "../components/Dashboard/Rounded";

export default function Dashboard() {
  return (
    <div className="flex flex-col gap-4 p-2 md:p-4">
      {/* Üst row */}
      <div className="flex flex-col md:flex-row gap-4">
        <div className="flex-1">
          <LineChart />
        </div>
        <div className="flex-1">
          <Zoomable />
        </div>
      </div>

      {/* Alt row */}
      <div className="flex flex-col md:flex-row gap-4">
        <div className="flex-1">
          <Donat />
        </div>
        <div className="flex-1">
          <Rounded />
        </div>
      </div>
    </div>
  );
}
