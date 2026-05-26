"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip
} from "recharts";

const data = [
  {name:"Mon", cpu:30},
  {name:"Tue", cpu:45},
  {name:"Wed", cpu:40},
  {name:"Thu", cpu:60},
  {name:"Fri", cpu:50},
];

export default function MetricsChart() {

  return (

    <div>

      <h2>CPU Monitoring</h2>

      <LineChart
        width={500}
        height={300}
        data={data}
      >

        <CartesianGrid strokeDasharray="3 3" />

        <XAxis dataKey="name" />

        <YAxis />

        <Tooltip />

        <Line
          type="monotone"
          dataKey="cpu"
          stroke="#8884d8"
        />

      </LineChart>

    </div>

  );

}