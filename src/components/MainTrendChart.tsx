import React, { useEffect, useRef } from 'react';
import * as echarts from 'echarts';
import { getProvinceHistory, GLOBAL_YEARLY_DATA, YEARS } from '../data';

interface MainTrendChartProps {
  selectedProvince: string | null;
  metricType: 'affected' | 'destroyed' | 'collapsed';
}

export default function MainTrendChart({ selectedProvince, metricType }: MainTrendChartProps) {
  const chartRef = useRef<HTMLDivElement>(null);
  const chartInstance = useRef<echarts.ECharts | null>(null);

  useEffect(() => {
    if (!chartRef.current) return;

    if (!chartInstance.current) {
      chartInstance.current = echarts.init(chartRef.current);
    }

    const chart = chartInstance.current;

    // Load trend data
    const locationName = selectedProvince || '全国';
    
    // Arrays for charting
    let yearsList = YEARS;
    let rainfallData: number[] = [];
    let damageData: number[] = [];

    if (selectedProvince) {
      // Province specific history
      const history = getProvinceHistory(selectedProvince);
      rainfallData = history.map(h => h.rainfall);
      damageData = history.map(h => h[metricType]);
    } else {
      // National aggregate history
      yearsList.forEach(year => {
        const nation = GLOBAL_YEARLY_DATA[year];
        rainfallData.push(nation.rainfall);
        // National total damage
        damageData.push(nation[metricType]);
      });
    }

    let damageLabel = "";
    let damageUnit = "";
    let damageColor = "#b800e6"; // Purple color for damage by default

    switch (metricType) {
      case 'affected':
        damageLabel = "作物受灾面积";
        damageUnit = " 千公顷";
        damageColor = "#ea580c"; // Warm Orange
        break;
      case 'destroyed':
        damageLabel = "作物绝收面积";
        damageUnit = " 千公顷";
        damageColor = "#8b5cf6"; // Royal purple
        break;
      case 'collapsed':
        damageLabel = "倒塌房屋总量";
        damageUnit = " 万间";
        damageColor = "#dc2626"; // Crimson
        break;
    }

    const option: echarts.EChartsOption = {
      title: {
        text: `${locationName} 2019-2024 年降雨量与${damageLabel}双轨趋势`,
        left: 'center',
        textStyle: {
          color: '#1e293b',
          fontSize: 13,
          fontWeight: 'bold',
          fontFamily: 'system-ui'
        },
        padding: [2, 0, 8, 0]
      },
      legend: {
        data: ['年降水量 (mm)', `${damageLabel} (${damageUnit.trim()})`],
        left: 'center',
        top: '11%',
        textStyle: { color: '#64748b', fontSize: 10 }
      },
      grid: {
        left: '3%',
        right: '3%',
        bottom: '8%',
        top: '28%',
        containLabel: true
      },
      tooltip: {
        trigger: 'axis',
        axisPointer: { type: 'cross' },
        formatter: (params: any) => {
          let rainStr = "";
          let damageStr = "";
          let yrName = params[0]?.name || "";

          params.forEach((param: any) => {
            if (param.seriesName.includes('降水量')) {
              rainStr = `<div>年降水量 💦: <span class="font-bold text-teal-600">${param.value}</span> mm</div>`;
            } else {
              damageStr = `<div>${damageLabel} 📉: <span class="font-bold" style="color: ${damageColor}">${param.value}</span>${damageUnit}</div>`;
            }
          });

          return `<div class="p-3 font-sans bg-slate-900 text-white rounded-lg shadow-2xl text-xs space-y-1">
            <div class="font-bold border-b border-slate-700 pb-1 mb-1 text-slate-300">${yrName} 年报告</div>
            ${rainStr}
            ${damageStr}
          </div>`;
        },
        borderWidth: 0,
        backgroundColor: 'transparent',
        shadowBlur: 0
      },
      xAxis: {
        type: 'category',
        data: yearsList.map(y => `${y}年`),
        axisLine: { lineStyle: { color: '#cbd5e1' } },
        axisLabel: { color: '#64748b' }
      },
      yAxis: [
        {
          type: 'value',
          position: 'left',
          axisLine: { show: true, lineStyle: { color: '#0d9488' } },
          axisLabel: { 
            color: '#0f766e',
            formatter: '{value} mm'
          },
          splitLine: { lineStyle: { color: '#f1f5f9' } }
        },
        {
          type: 'value',
          position: 'right',
          axisLine: { show: true, lineStyle: { color: damageColor } },
          axisLabel: { 
            color: damageColor,
            formatter: `{value} ${damageUnit.trim()}`
          },
          splitLine: { show: false }
        }
      ],
      series: [
        {
          name: '年降水量 (mm)',
          type: 'line',
          yAxisIndex: 0,
          data: rainfallData,
          smooth: true,
          symbolSize: 8,
          lineStyle: { width: 3.5, color: '#0d9488' },
          itemStyle: { color: '#0d9488' },
          areaStyle: {
            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
              { offset: 0, color: 'rgba(13, 148, 136, 0.2)' },
              { offset: 1, color: 'rgba(13, 148, 136, 0.0)' }
            ])
          }
        },
        {
          name: `${damageLabel} (${damageUnit.trim()})`,
          type: 'line',
          yAxisIndex: 1,
          data: damageData,
          smooth: true,
          symbolSize: 8,
          lineStyle: { width: 3.5, color: damageColor, type: 'dashed' },
          itemStyle: { color: damageColor }
        }
      ]
    };

    chart.setOption(option, true);

    const resizeObserver = new ResizeObserver(() => {
      chart.resize();
    });
    if (chartRef.current) {
      resizeObserver.observe(chartRef.current.parentElement as Element);
    }

    return () => {
      resizeObserver.disconnect();
    };
  }, [selectedProvince, metricType]);

  return (
    <div className="relative w-full h-[330px]">
      <div ref={chartRef} className="w-full h-full" id="historical_dual_trend_chart" />
    </div>
  );
}
