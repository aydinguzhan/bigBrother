import React, { useState } from "react";
import ReactApexChart from "react-apexcharts";

export const Zoomable = () => {
  const [state, setState] = useState({
    series: [
      {
        name: "XYZ MOTORS",
        data: [
          [new Date("2025-01-01").getTime(), 1200000],
          [new Date("2025-01-02").getTime(), 1500000],
          [new Date("2025-01-03").getTime(), 1700000],
          [new Date("2025-01-04").getTime(), 200000],
          [new Date("2025-01-05").getTime(), 1300000],
          [new Date("2025-01-06").getTime(), 800000],
          [new Date("2025-01-07").getTime(), 500000],
          [new Date("2025-01-08").getTime(), 200000],
          [new Date("2025-01-09").getTime(), 1800000],
        ],
      },
    ],
    options: {
      chart: {
        type: "area",
        stacked: false,
        height: 350,
        zoom: {
          type: "x",
          enabled: true,
          autoScaleYaxis: true,
        },
        toolbar: {
          autoSelected: "zoom",
        },
      },
      dataLabels: {
        enabled: false,
      },
      markers: {
        size: 0,
      },
      title: {
        text: "Stock Price Movement",
        align: "left",
      },
      fill: {
        type: "gradient",
        gradient: {
          shadeIntensity: 1,
          inverseColors: false,
          opacityFrom: 0.5,
          opacityTo: 0,
          stops: [0, 90, 100],
        },
      },
      yaxis: {
        labels: {
          formatter: function (val) {
            return (val / 1000000).toFixed(0);
          },
        },
        title: {
          text: "Price",
        },
      },
      xaxis: {
        type: "datetime",
      },
      tooltip: {
        shared: false,
        y: {
          formatter: function (val) {
            return (val / 1000000).toFixed(0);
          },
        },
      },
    },
  });

  return (
    <div className="flex-1 min-h-[300px] md:min-h-[350px] p-2">
      <ReactApexChart
        options={state.options}
        series={state.series}
        type="area"
        height={"100%"}
      />
    </div>
  );
};
