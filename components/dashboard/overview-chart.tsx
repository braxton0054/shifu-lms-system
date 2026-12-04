"use client";

import { Area, AreaChart, CartesianGrid, XAxis } from "recharts";
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";

const data = [
  { day: "Mon", minutes: 35 },
  { day: "Tue", minutes: 20 },
  { day: "Wed", minutes: 60 },
  { day: "Thu", minutes: 35 },
  { day: "Fri", minutes: 80 },
  { day: "Sat", minutes: 35 },
  { day: "Sun", minutes: 70 },
];

const config = {
  minutes: {
    label: "Minutes",
    color: "var(--chart-1)",
  },
} satisfies ChartConfig;

export function OverviewChart() {
  return (
    <ChartContainer config={config} className="h-[260px] w-full">
      <AreaChart data={data} margin={{ left: 8, right: 8 }}>
        <CartesianGrid vertical={false} />
        <XAxis dataKey="day" tickLine={false} tickMargin={8} />
        <ChartTooltip content={<ChartTooltipContent />} />
        <Area
          dataKey="minutes"
          type="monotone"
          fill="var(--color-minutes)"
          fillOpacity={0.2}
          stroke="var(--color-minutes)"
        />
      </AreaChart>
    </ChartContainer>
  );
}

