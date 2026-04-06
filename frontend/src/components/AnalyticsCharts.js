'use client';
import { 
  PieChart, Pie, Cell, Tooltip as PieTooltip, Legend, ResponsiveContainer,
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as BarTooltip
} from 'recharts';

const COLORS = ['#4F46E5', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6', '#EC4899', '#06B6D4'];

export default function AnalyticsCharts({ categoryData, monthlyData }) {
  // Format Category Data for Recharts pie chart
  const pieData = categoryData?.labels?.map((label, index) => ({
    name: label,
    value: categoryData.values[index]
  })) || [];

  // Format Monthly Data for Recharts bar chart
  const barData = monthlyData?.labels?.map((label, index) => ({
    name: label,
    Income: monthlyData.incomeValues[index],
    Expense: monthlyData.expenseValues[index]
  })) || [];

  return (
    <div className="charts-grid">
      <div className="card">
        <h3 className="card-title">Expense Category Breakdown</h3>
        <div style={{ height: 300 }}>
          {pieData.length > 0 ? (
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <PieTooltip formatter={(value) => `$${value.toLocaleString()}`} />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          ) : (
             <p className="text-muted" style={{textAlign:'center', marginTop:'100px'}}>No expense data available</p>
          )}
        </div>
      </div>

      <div className="card">
        <h3 className="card-title">Income vs Expenses Progression</h3>
        <div style={{ height: 300 }}>
          {barData.length > 0 ? (
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={barData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} />
                <BarTooltip formatter={(value) => `$${value.toLocaleString()}`} cursor={{fill: 'transparent'}} />
                <Legend />
                <Bar dataKey="Income" fill="#10B981" radius={[4, 4, 0, 0]} />
                <Bar dataKey="Expense" fill="#EF4444" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <p className="text-muted" style={{textAlign:'center', marginTop:'100px'}}>No timeline data available</p>
          )}
        </div>
      </div>
    </div>
  );
}
