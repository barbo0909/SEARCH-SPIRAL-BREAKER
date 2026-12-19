import { useId, useState } from 'react'
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { Table2 } from 'lucide-react'
import type { AppState } from '../../types'
import { summarize, formatNumber } from './analytics'
import { Button, EmptyState } from '../../components/ui'

export type Metric = 'minutes' | 'repeats' | 'anxiety' | 'exercises' | 'tasks' | 'points'
const metricLabels: Record<Metric, string> = {
  minutes: 'Ortalama günlük süre (dakika)',
  repeats: 'Kaydedilen toplam tekrarlayan arama',
  anxiety: 'Ortalama kaygı düzeyi (0–10)',
  exercises: 'Tamamlanan beceri egzersizi',
  tasks: 'Tamamlanan görev / öz değerlendirme',
  points: 'Katılım puanı',
}
export function TrendChart({
  state,
  metric = 'minutes',
  compact = false,
}: {
  state: AppState
  metric?: Metric
  compact?: boolean
}) {
  const [table, setTable] = useState(false)
  const gradientId = useId().replaceAll(':', '')
  const data = summarize(state)
  const hasData = ['minutes', 'repeats', 'anxiety'].includes(metric)
    ? data.some((d) =>
        metric === 'anxiety'
          ? d.before !== null || d.after !== null
          : d[metric as 'minutes' | 'repeats'] !== null,
      )
    : metric === 'exercises'
      ? state.exercises.length > 0
      : metric === 'tasks'
        ? Object.keys(state.tasks).length + Object.keys(state.reflections).length > 0
        : state.rewards.length > 0
  if (!hasData)
    return (
      <EmptyState
        title="Burada zamanla bir hikâye oluşacak."
        to={
          metric === 'minutes' || metric === 'repeats' || metric === 'anxiety'
            ? '/app/gunluk'
            : '/app/program'
        }
        action="İlk adımı at"
      >
        {metricLabels[metric]} için henüz kayıt yok. Eksik günler sıfır olarak hesaplanmaz.
      </EmptyState>
    )
  const grid = <CartesianGrid stroke="#e8eeed" strokeDasharray="3 5" vertical={false} />
  const xAxis = (
    <XAxis
      dataKey="label"
      tickLine={false}
      axisLine={false}
      tick={{ fill: '#73848a', fontSize: 12 }}
      dy={9}
    />
  )
  const yAxis = (
    <YAxis
      tickLine={false}
      axisLine={false}
      tick={{ fill: '#73848a', fontSize: 11 }}
      width={34}
      domain={
        metric === 'anxiety'
          ? [0, 10]
          : metric === 'tasks'
            ? [0, 2]
            : metric === 'points'
              ? [0, 20]
              : [0, 'auto']
      }
      allowDecimals={metric === 'minutes' || metric === 'anxiety'}
    />
  )
  const tooltip = (
    <Tooltip
      contentStyle={{ borderRadius: 12, border: '1px solid #dce7e3', fontSize: 12 }}
      formatter={(value) => formatNumber(typeof value === 'number' ? value : null)}
    />
  )
  return (
    <div className="trend-chart">
      <div
        role="img"
        aria-label={`${metricLabels[metric]}, dört haftalık grafik. Sayısal değerler aşağıdaki veri tablosunda mevcut.`}
        className={compact ? 'chart-compact' : 'chart-full'}
      >
        <ResponsiveContainer width="100%" height="100%" minWidth={0}>
          {metric === 'minutes' ? (
            <AreaChart data={data} margin={{ top: 14, right: 15, left: 0, bottom: 15 }}>
              <defs>
                <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#8ed5d0" stopOpacity={0.45} />
                  <stop offset="100%" stopColor="#8ed5d0" stopOpacity={0.01} />
                </linearGradient>
              </defs>
              {grid}
              {xAxis}
              {yAxis}
              {tooltip}
              <Area
                type="monotone"
                dataKey="minutes"
                name="Süre (dk)"
                stroke="#348f88"
                strokeWidth={2.5}
                fill={`url(#${gradientId})`}
                dot={{ r: 4, fill: '#fff', strokeWidth: 2 }}
                connectNulls={false}
                isAnimationActive={false}
              />
            </AreaChart>
          ) : metric === 'anxiety' ? (
            <LineChart data={data} margin={{ top: 14, right: 15, bottom: 15 }}>
              {grid}
              {xAxis}
              {yAxis}
              {tooltip}
              <Legend iconType="circle" wrapperStyle={{ fontSize: 12, paddingTop: 15 }} />
              <Line
                dataKey="before"
                name="Arama öncesi"
                stroke="#338b83"
                strokeWidth={2.5}
                connectNulls={false}
                isAnimationActive={false}
              />
              <Line
                dataKey="after"
                name="Arama sonrası"
                stroke="#b9a383"
                strokeWidth={2.5}
                connectNulls={false}
                isAnimationActive={false}
              />
            </LineChart>
          ) : (
            <BarChart data={data} margin={{ top: 14, right: 15, bottom: 15 }}>
              {grid}
              {xAxis}
              {yAxis}
              {tooltip}
              <Bar
                dataKey={metric}
                name={metricLabels[metric]}
                fill="#79bbb0"
                radius={[6, 6, 0, 0]}
                maxBarSize={44}
                isAnimationActive={false}
              />
            </BarChart>
          )}
        </ResponsiveContainer>
      </div>
      <div className="chart-caption">
        <span>Yalnızca öz bildirim ve uygulama içi kayıtlar.</span>
        <Button
          variant="ghost"
          className="text-button"
          aria-expanded={table}
          onClick={() => setTable(!table)}
        >
          <Table2 size={14} /> {table ? 'Tabloyu gizle' : 'Veri tablosu'}
        </Button>
      </div>
      {table && (
        <div className="table-wrap">
          <table>
            <caption>{metricLabels[metric]}</caption>
            <thead>
              <tr>
                <th>Hafta</th>
                <th>Kayıtlı gün</th>
                {metric === 'anxiety' ? (
                  <>
                    <th>Önce</th>
                    <th>Sonra</th>
                  </>
                ) : (
                  <th>Değer</th>
                )}
              </tr>
            </thead>
            <tbody>
              {data.map((d) => (
                <tr key={d.week}>
                  <th>{d.label}</th>
                  <td>{d.days}</td>
                  {metric === 'anxiety' ? (
                    <>
                      <td>{formatNumber(d.before)}</td>
                      <td>{formatNumber(d.after)}</td>
                    </>
                  ) : (
                    <td>{formatNumber(d[metric])}</td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
