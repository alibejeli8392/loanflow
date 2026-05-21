import { supabase } from '../lib/supabase';

function mapAnalyticsRow(row) {
  return {
    totalVisitors: row.total_visitors,
    visitorChange: row.visitor_change,
    conversionRate: Number(row.conversion_rate),
    conversionChange: row.conversion_change,
    dropOffRate: Number(row.drop_off_rate),
    dropOffChange: row.drop_off_change,
    avgTime: row.avg_time,
    dateRange: row.date_range,
  };
}

export async function fetchPeriodData(period) {
  const [analyticsResult, funnelResult, visitorsResult] = await Promise.all([
    supabase.from('analytics').select('*').eq('period', period).single(),
    supabase.from('funnel_steps').select('*').eq('period', period).order('step_order'),
    supabase.from('daily_visitors').select('*').eq('period', period).order('id'),
  ]);

  if (analyticsResult.error) throw analyticsResult.error;
  if (funnelResult.error) throw funnelResult.error;
  if (visitorsResult.error) throw visitorsResult.error;

  const base = mapAnalyticsRow(analyticsResult.data);

  return {
    ...base,
    dailyVisitors: (visitorsResult.data ?? []).map((row) => ({
      date: row.date,
      v: row.visitors,
    })),
    funnel: (funnelResult.data ?? []).map((row) => ({
      step: row.step_name,
      value: row.value,
      pct: row.pct,
      drop: row.drop_off,
    })),
  };
}

export async function fetchAnalyticsSummary(period) {
  const { data, error } = await supabase.from('analytics').select('*').eq('period', period).single();
  if (error) throw error;
  return mapAnalyticsRow(data);
}
