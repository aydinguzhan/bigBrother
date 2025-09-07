import { useState } from "react";
import ReactApexChart from "react-apexcharts";

export const Donat = () => {
  const [state, setState] = useState({
    series: [44, 55, 41, 17, 15],
    options: {
      chart: {
        type: "donut",
      },
      responsive: [
        {
          breakpoint: 480,
          options: {
            chart: {
              width: 200,
            },
            legend: {
              position: "bottom",
            },
          },
        },
      ],
    },
  });

  return (
    <div className="flex-1 min-h-[300px] md:min-h-[350px] p-2">
      <ReactApexChart
        height={"100%"}
        options={state.options}
        series={state.series}
        type="donut"
      />
    </div>
  );
};
