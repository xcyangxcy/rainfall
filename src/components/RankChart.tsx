import React, { useEffect, useRef } from 'react';
import * as echarts from 'echarts';

interface RankChartProps {
  year: number;
  metricType: 'rainfall' | 'affected' | 'destroyed' | 'collapsed';
  data: any[];
}

export default function RankChart({ year, metricType, data }: RankChartProps) {
  const chartRef = useRef<HTMLDivElement>(null);
  const chartInstance = useRef<echarts.ECharts | null>(null);

  useEffect(() => {
    if (!chartRef.current) return;

    if (!chartInstance.current) {
      chartInstance.current = echarts.init(chartRef.current);
    }

    const chart = chartInstance.current;

    // Map labels and color schemes
    let metricLabel = "";
    let itemColor = "#0d9488"; // Teal by default
    let unit = "";

    switch (metricType) {
      case 'rainfall':
        metricLabel = "年降水量";
        itemColor = "#0f766e";
        unit = " mm";
        break;
      case 'affected':
        metricLabel = "受灾面积";
        itemColor = "#d97706";
        unit = " 千公顷";
        break;
      case 'destroyed':
        metricLabel = "绝收面积";
        itemColor = "#7c3aed";
        unit = " 千公顷";
        break;
      case 'collapsed':
        metricLabel = "倒塌房屋";
        itemColor = "#dc2626";
        unit = " 万间";
        break;
    }

    // Sort descending by selected metric, then take the top 15 for readable bar height
    const sortedData = [...data]
      .filter(item => item.name !== '全国')
      .sort((a, b) => (b[metricType] || 0) - (a[metricType] || 0))
      .slice(0, 15)
      .reverse(); // Reverse so that the highest values are on top in horizontal ECharts bars

    const yAxisData = sortedData.map(item => item.name);
    const seriesData = sortedData.map(item => item[metricType]);

    const option: echarts.EChartsOption = {
      title: {
        text: `${year}年 各省别【${metricLabel}】Top 15 排名`,
        left: '2%',
        textStyle: {
          color: '#1e293b',
          fontSize: 14,
          fontWeight: 'bold',
          fontFamily: 'system-ui'
        },
        padding: [5, 0, 15, 0]
      },
      grid: {
        left: '3%',
        right: '12%',
        bottom: '3%',
        top: '15%',
        containLabel: true
      },
      tooltip: {
        trigger: 'axis',
        axisPointer: { type: 'shadow' },
        formatter: (params: any) => {
          const item = params[0];
          return `<div class="p-2 font-sans bg-slate-900 text-white rounded-lg text-xs">
            <span class="font-bold text-slate-300 block mb-1">${item.name}</span>
            <span>${metricLabel}: <span class="font-bold text-teal-400">${item.value}</span>${unit}</span>
          </div>`;
        },
        borderWidth: 0,
        backgroundColor: 'transparent',
        shadowBlur: 0
      },
      xAxis: {
        type: 'value',
        splitLine: {
          lineStyle: {
            color: '#f1f5f9',
            type: 'dashed'
          }
        },
        axisLabel: {
          color: '#64748b',
          fontSize: 10
        }
      },
      yAxis: {
        type: 'category',
        data: yAxisData,
        axisLine: { show: false },
        axisTick: { show: false },
        axisLabel: {
          color: '#334155',
          fontSize: 11,
          fontWeight: 'normal'
        }
      },
      series: [
        {
          name: metricLabel,
          type: 'bar',
          data: seriesData,
          barWidth: '60%',
          itemStyle: {
            color: new echarts.graphic.LinearGradient(1, 0, 0, 0, [
              { offset: 0, color: itemColor },
              { offset: 1, color: itemColor + '30' } // Fade to transparent
            ]),
            borderRadius: [0, 4, 4, 0]
          },
          label: {
            show: true,
            position: 'right',
            formatter: (params: any) => `${params.value}${unit}`,
            color: '#475569',
            fontSize: 10,
            fontFamily: 'monospace'
          },
          showBackground: true,
          backgroundStyle: {
            color: '#f8fafc',
            borderRadius: [0, 4, 4, 0]
          }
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
  }, [year, metricType, data]);

  return (
    <div className="relative w-full h-full min-h-[500px]">
      <div ref={chartRef} className="w-full h-full min-h-[500px]" id="provincial_ranking_chart" />
    </div>
  );
}
