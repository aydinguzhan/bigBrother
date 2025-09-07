import React, { useState } from "react";
import ReactApexChart from "react-apexcharts";

export default function Rounded() {
  function generateData(count, yrange) {
    let i = 0;
    const series = [];
    while (i < count) {
      series.push({
        x: `Label ${i + 1}`, // X ekseni label’ları
        y:
          Math.floor(Math.random() * (yrange.max - yrange.min + 1)) +
          yrange.min,
      });
      i++;
    }
    return series;
  }

  const [state, setState] = useState({
    series: [
      {
        name: "Metric1",
        data: generateData(20, {
          min: 0,
          max: 90,
        }),
      },
      {
        name: "Metric2",
        data: generateData(20, {
          min: 0,
          max: 90,
        }),
      },
      {
        name: "Metric3",
        data: generateData(20, {
          min: 0,
          max: 90,
        }),
      },
      {
        name: "Metric4",
        data: generateData(20, {
          min: 0,
          max: 90,
        }),
      },
      {
        name: "Metric5",
        data: generateData(20, {
          min: 0,
          max: 90,
        }),
      },
      {
        name: "Metric6",
        data: generateData(20, {
          min: 0,
          max: 90,
        }),
      },
      {
        name: "Metric7",
        data: generateData(20, {
          min: 0,
          max: 90,
        }),
      },
      {
        name: "Metric8",
        data: generateData(20, {
          min: 0,
          max: 90,
        }),
      },
      {
        name: "Metric8",
        data: generateData(20, {
          min: 0,
          max: 90,
        }),
      },
    ],
    options: {
      chart: {
        height: 350,
        type: "heatmap",
      },
      stroke: {
        width: 0,
      },
      plotOptions: {
        heatmap: {
          radius: 30,
          enableShades: false,
          colorScale: {
            ranges: [
              {
                from: 0,
                to: 50,
                color: "#008FFB",
              },
              {
                from: 51,
                to: 100,
                color: "#00E396",
              },
            ],
          },
        },
      },
      dataLabels: {
        enabled: true,
        style: {
          colors: ["#fff"],
        },
      },
      xaxis: {
        type: "category",
      },
      title: {
        text: "Rounded (Range without Shades)",
      },
    },
  });

  return (
    <div className="flex-1 min-h-[300px] md:min-h-[350px] p-2">
      <ReactApexChart
        options={state.options}
        series={state.series}
        type="heatmap"
        height={"100%"}
      />
    </div>
  );
}
