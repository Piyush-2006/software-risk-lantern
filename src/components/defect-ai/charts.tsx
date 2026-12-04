import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { DEMO_DISTRIBUTION, DEMO_FEATURE_IMPORTANCE, DEMO_TREND } from "@/lib/defectai";

const chartTick = { fill: "var(--muted-foreground)", fontSize: 10 };

export function DistributionChart() {
  return (
    <div className="relative h-[225px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie data={DEMO_DISTRIBUTION} dataKey="value" nameKey="name" innerRadius={62} outerRadius={84} paddingAngle={4} stroke="none">
            <Cell fill="var(--chart-1)" />
            <Cell fill="var(--chart-2)" />
          </Pie>
          <Tooltip />
        </PieChart>
      </ResponsiveContainer>
      <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
        <span className="font-mono text-2xl font-semibold tabular-nums text-foreground">1,284</span>
        <span className="mt-1 text-[10px] text-muted-foreground">modules</span>
      </div>
    </div>
  );
}

export function DefectTrendChart() {
  return (
    <div className="h-[225px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={DEMO_TREND} margin={{ top: 10, right: 3, left: -20, bottom: 0 }}>
          <defs>
            <linearGradient id="defectFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--chart-1)" stopOpacity={0.26} />
              <stop offset="95%" stopColor="var(--chart-1)" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="clearFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--chart-2)" stopOpacity={0.18} />
              <stop offset="95%" stopColor="var(--chart-2)" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid stroke="var(--border)" strokeDasharray="3 5" vertical={false} />
          <XAxis dataKey="month" axisLine={false} tickLine={false} tick={chartTick} dy={8} />
          <YAxis axisLine={false} tickLine={false} tick={chartTick} />
          <Tooltip />
          <Area type="monotone" dataKey="clear" stroke="var(--chart-2)" strokeWidth={2} fill="url(#clearFill)" />
          <Area type="monotone" dataKey="defective" stroke="var(--chart-1)" strokeWidth={2} fill="url(#defectFill)" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

export function FeatureImportanceChart() {
  return (
    <div className="h-[270px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={DEMO_FEATURE_IMPORTANCE} layout="vertical" margin={{ top: 3, right: 10, bottom: 0, left: 0 }}>
          <CartesianGrid stroke="var(--border)" strokeDasharray="3 5" horizontal={false} />
          <XAxis type="number" axisLine={false} tickLine={false} tick={chartTick} domain={[0, 100]} />
          <YAxis type="category" dataKey="feature" width={190} axisLine={false} tickLine={false} tick={chartTick} />
          <Tooltip />
          <Bar dataKey="value" fill="var(--chart-1)" barSize={14} radius={[0, 2, 2, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}