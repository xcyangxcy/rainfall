import React, { useEffect, useRef } from 'react';
import * as echarts from 'echarts';

interface ScatterChartProps {
  year: number;
  metricType: 'affected' | 'destroyed' | 'collapsed';
  data: any[];
}

export default function ScatterChart({ year, metricType, data }: ScatterChartProps) {
  const chartRef = useRef<HTMLDivElement>(null);
  const chartInstance = useRef<echarts.ECharts | null>(null);

  useEffect(() => {
    if (!chartRef.current) return;

    if (!chartInstance.current) {
      chartInstance.current = echarts.init(chartRef.current);
    }

    const chart = chartInstance.current;

    // Filter out '全国' from scatter data
    const filteredData = data.filter(item => item.name !== '全国');

    // Scatter data format: [Rainfall, SelectedMetricValue, ProvinceName]
    const scatterData = filteredData.map(item => [
      item.rainfall || 0,
      item[metricType] || 0,
      item.name
    ]);

    let yAxisName = "";
    let riskThresholdHigh = 800;   // High risk boundary
    let riskThresholdMedium = 300; // Medium risk boundary

    switch (metricType) {
      case 'affected':
        yAxisName = "作物受灾面积 (千公顷)";
        riskThresholdHigh = 600;
        riskThresholdMedium = 200;
        break;
      case 'destroyed':
        yAxisName = "作物绝收面积 (千公顷)";
        riskThresholdHigh = 100;
        riskThresholdMedium = 30;
        break;
      case 'collapsed':
        yAxisName = "倒塌房屋量 (万间)";
        riskThresholdHigh = 1.0;
        riskThresholdMedium = 0.2;
        break;
    }

    const option: echarts.EChartsOption = {
      title: {
        text: `${year}年 降水量 与 灾损指标 关联散点图`,
        left: 'center',
        textStyle: {
          color: '#1e293b',
          fontSize: 14,
          fontWeight: 'bold',
          fontFamily: 'system-ui'
        },
        padding: [5, 0, 15, 0]
      },
      grid: {
        left: '10%',
        right: '12%',
        bottom: '15%',
        top: '18%'
      },
      tooltip: {
        trigger: 'item',
        formatter: (params: any) => {
          const rawData = params.data;
          const provName = rawData[2];
          const rain = rawData[0];
          const damage = rawData[1];
          let riskText = "低风险偏弱";
          let riskColor = "text-emerald-500";

          if (damage >= riskThresholdHigh) {
            riskText = "高危害爆发";
            riskColor = "text-rose-500";
          } else if (damage >= riskThresholdMedium) {
            riskText = "中等危害爆发";
            riskColor = "text-amber-500";
          }

          const unitSuffix = metricType === 'collapsed' ? ' 万间' : ' 千公顷';

          return `<div class="p-3 font-sans bg-slate-900 text-white rounded-lg shadow-xl text-xs space-y-1">
            <div class="font-bold border-b border-slate-700 pb-1 mb-2 text-slate-200 text-sm flex items-center justify-between gap-4">
              <span>${provName}</span>
              <span class="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-slate-800 ${riskColor}">${riskText}</span>
            </div>
            <div>年降雨量: <span class="font-bold text-teal-400">${rain}</span> mm</div>
            <div>灾害损失: <span class="font-bold text-amber-400">${damage}</span>${unitSuffix}</div>
          </div>`;
        },
        borderWidth: 0,
        backgroundColor: 'transparent',
        shadowBlur: 0
      },
      xAxis: {
        name: '年降雨量 (mm)',
        nameLocation: 'middle',
        nameGap: 24,
        type: 'value',
        splitLine: {
          lineStyle: {
            color: '#f1f5f9',
            type: 'dashed'
          }
        },
        axisLabel: { color: '#64748b' }
      },
      yAxis: {
        name: yAxisName,
        nameLocation: 'middle',
        nameGap: 36,
        type: 'value',
        splitLine: {
          lineStyle: {
            color: '#f1f5f9',
            type: 'dashed'
          }
        },
        axisLabel: { color: '#64748b' }
      },
      series: [
        {
          name: '省份',
          type: 'scatter',
          symbolSize: (val: any) => {
            // Compute dynamic symbol scale based on damage levels to enhance visibility of extremes
            const baseVal = val[1];
            if (metricType === 'collapsed') {
              return Math.max(10, Math.min(38, Math.sqrt(baseVal * 100) * 2.5 + 8));
            }
            return Math.max(10, Math.min(38, Math.sqrt(baseVal) * 1.5 + 8));
          },
          data: scatterData,
          itemStyle: {
            color: (params: any) => {
              const val = params.data[1];
              if (val >= riskThresholdHigh) {
                return new echarts.graphic.RadialGradient(0.4, 0.3, 1, [
                  { offset: 0, color: '#f87171' },
                  { offset: 1, color: '#dc2626' }
                ]); // High danger Alert Dark Crimson
              } else if (val >= riskThresholdMedium) {
                return new echarts.graphic.RadialGradient(0.4, 0.3, 1, [
                  { offset: 0, color: '#fbbf24' },
                  { offset: 1, color: '#d97706' }
                ]); // Medium warning Ochre
              }
              return new echarts.graphic.RadialGradient(0.4, 0.3, 1, [
                { offset: 0, color: '#34d399' },
                { offset: 1, color: '#059669' }
              ]); // Low Risk calm Emerald
            },
            opacity: 0.85,
            borderColor: '#ffffff',
            borderWidth: 1.5,
            shadowBlur: 4,
            shadowColor: 'rgba(0,0,0,0.15)'
          },
          emphasis: {
            itemStyle: {
              borderColor: '#1e293b',
              borderWidth: 2.5,
              opacity: 1,
              shadowBlur: 10,
              shadowColor: 'rgba(0,0,0,0.3)'
            }
          },
          label: {
            show: true,
            position: 'top',
            formatter: (params: any) => params.data[2],
            color: '#475569',
            fontSize: 8,
            fontWeight: 'normal',
            distance: 4
          }
        }
      ]
    };

    chart.setOption(option);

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
    <div className="relative w-full h-[400px]">
      <div ref={chartRef} className="w-full h-full" id="correlations_scatter_chart" />
    </div>
  );
}
