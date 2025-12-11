import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { GameState } from '../types';

interface StatsChartProps {
  stats: GameState;
}

export const StatsChart: React.FC<StatsChartProps> = ({ stats }) => {
  const data = [
    { name: 'Correct', value: stats.correctAnswers, color: '#22c55e' }, // Green
    { name: 'Wrong', value: stats.wrongAnswers, color: '#ef4444' }, // Red
  ];

  // Prevent empty chart rendering
  if (stats.correctAnswers === 0 && stats.wrongAnswers === 0) {
    return <div className="text-center text-gray-400">No data to display</div>;
  }

  return (
    <div className="h-64 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={60}
            outerRadius={80}
            paddingAngle={5}
            dataKey="value"
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip 
            contentStyle={{ backgroundColor: '#fff', borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
          />
          <Legend verticalAlign="bottom" height={36} />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};
