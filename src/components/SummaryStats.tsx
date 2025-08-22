import { SummaryStats as SummaryStatsType } from '@/types/running';

interface SummaryStatsProps {
  summary: SummaryStatsType | null;
}

export function SummaryStats({ summary }: SummaryStatsProps) {
  if (!summary) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[1, 2, 3].map((i) => (
          <div key={i} className="bg-white rounded-lg shadow-sm p-6 animate-pulse">
            <div className="h-4 bg-gray-200 rounded mb-2"></div>
            <div className="h-8 bg-gray-200 rounded"></div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {/* Total Distance */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <h3 className="text-sm font-medium text-gray-500 mb-2">Total</h3>
        <p className="text-2xl font-bold text-gray-900">
          {summary.total_km.toFixed(2)} km
        </p>
      </div>

      {/* Last 7 Days */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <h3 className="text-sm font-medium text-gray-500 mb-2">Last 7 Days</h3>
        <p className="text-2xl font-bold text-gray-900">
          {summary.last_7_days_km.toFixed(2)} km
        </p>
      </div>

      {/* This Month */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <h3 className="text-sm font-medium text-gray-500 mb-2">This Month</h3>
        <p className="text-2xl font-bold text-gray-900">
          {summary.this_month_km.toFixed(2)} km
        </p>
      </div>
    </div>
  );
}

