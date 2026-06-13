import React, { useEffect, useRef, useState } from 'react';
import * as echarts from 'echarts';

interface ChinaMapProps {
  year: number;
  metricType: 'rainfall' | 'affected' | 'destroyed' | 'collapsed';
  selectedProvince: string | null;
  onSelectProvince: (province: string | null) => void;
  data: any[];
}

export default function ChinaMap({
  year,
  metricType,
  selectedProvince,
  onSelectProvince,
  data
}: ChinaMapProps) {
  const mapRef = useRef<HTMLDivElement>(null);
  const chartInstance = useRef<echarts.ECharts | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // Normalization function to handle any variance in geojson vs data province naming
  const normalizeName = (name: string): string => {
    if (!name) return "";
    if (name.startsWith("内蒙古")) return "内蒙古";
    if (name.startsWith("黑龙江")) return "黑龙江";
    return name.replace(/(省|市|自治区|特别行政区|回族|维吾尔|壮族)/g, "").trim();
  };

  // Fetch geoJSON and register map once on mount
  useEffect(() => {
    let active = true;
    const fetchAndRegisterMap = async () => {
      try {
        setLoading(true);
        setError(null);
        // Authoritative DataV GeoJSON database containing complete legal boundaries
        const response = await fetch('https://geo.datav.aliyun.com/areas_v3/bound/100000_full.json');
        if (!response.ok) {
          throw new Error('Failed to fetch China GeoJSON boundary database');
        }
        const geoJson = await response.json();

        // Normalize feature names inside geoJSON to match short province naming
        geoJson.features = geoJson.features.map((feature: any) => {
          if (feature.properties && feature.properties.name) {
            feature.properties.name = normalizeName(feature.properties.name);
          }
          return feature;
        });

        if (active) {
          echarts.registerMap('china', geoJson);
          setLoading(false);
        }
      } catch (err: any) {
        console.error("Geospatial fetch failed:", err);
        // Fallback to jsdelivr archive package standard map
        try {
          const responseArchive = await fetch('https://cdn.jsdelivr.net/npm/echarts@4.9.0/map/json/china.json');
          if (responseArchive.ok && active) {
            const geoJsonArchive = await responseArchive.json();
            geoJsonArchive.features = geoJsonArchive.features.map((feature: any) => {
              if (feature.properties && feature.properties.name) {
                feature.properties.name = normalizeName(feature.properties.name);
              }
              return feature;
            });
            echarts.registerMap('china', geoJsonArchive);
            setLoading(false);
          } else {
            throw new Error('Fallback maps failed');
          }
        } catch (errFallback) {
          if (active) {
            setError("地图资源加载失败，请检查网络连接或稍后重试");
            setLoading(false);
          }
        }
      }
    };

    fetchAndRegisterMap();

    return () => {
      active = false;
      if (chartInstance.current) {
        chartInstance.current.dispose();
        chartInstance.current = null;
      }
    };
  }, []);

  // Initialize ECharts instance on mount / loaded state
  useEffect(() => {
    if (loading || error || !mapRef.current) return;

    if (!chartInstance.current) {
      chartInstance.current = echarts.init(mapRef.current);

      // Handle map clicks
      chartInstance.current.on('click', (params: any) => {
        if (params.name) {
          const clickedProv = normalizeName(params.name);
          onSelectProvince(clickedProv);
        }
      });
    }

    const chart = chartInstance.current;

    // Build map series data based on selected metric
    const mapData = data.map((item) => ({
      name: item.name,
      value: item[metricType]
    }));

    // Setup bounds & color schemas for metrics
    let visualMapMin = 0;
    let visualMapMax = 2000;
    let metricLabel = "";
    let colorPalette: string[] = [];

    switch (metricType) {
      case 'rainfall':
        visualMapMin = 100;
        visualMapMax = 2400;
        metricLabel = "年降雨量 (mm)";
        colorPalette = ['#f0fdfa', '#ccfbf1', '#99f6e4', '#5eead4', '#2dd4bf', '#14b8a6', '#0f766e', '#115e59', '#134e4a'];
        break;
      case 'affected':
        visualMapMin = 0;
        visualMapMax = 1200;
        metricLabel = "农作物受灾面积 (千公顷)";
        colorPalette = ['#fff9db', '#ffe066', '#fcc419', '#e03131']; // Soft warmth scaling to red alert
        break;
      case 'destroyed':
        visualMapMin = 0;
        visualMapMax = 350;
        metricLabel = "农作物绝收面积 (千公顷)";
        colorPalette = ['#faf5ff', '#ebd5ff', '#d8b4fe', '#b800e6']; // Purple theme
        break;
      case 'collapsed':
        visualMapMin = 0;
        visualMapMax = 5;
        metricLabel = "房屋倒塌间数 (万间)";
        colorPalette = ['#fdf2f2', '#fde8e8', '#fbd5d5', '#f8b4b4', '#f05252', '#c81e1e', '#9b1c1c']; // Intense safety Alert
        break;
    }

    const option: echarts.EChartsOption = {
      backgroundColor: 'transparent',
      tooltip: {
        trigger: 'item',
        formatter: (params: any) => {
          const val = params.value !== undefined && !isNaN(params.value) ? `${params.value}` : '暂无数据';
          const suffix = metricType === 'rainfall' ? ' mm' : (metricType === 'collapsed' ? ' 万间' : ' 千公顷');
          return `<div class="p-2 font-sans bg-slate-900 text-white rounded-lg shadow-xl text-xs space-y-1">
            <div class="font-bold border-b border-slate-700 pb-1 mb-1 text-slate-200">${params.name}</div>
            <div>${metricLabel}: <span class="font-bold text-amber-400">${val}</span>${params.value !== undefined ? suffix : ''}</div>
          </div>`;
        },
        className: 'custom-map-tooltip',
        borderWidth: 0,
        backgroundColor: 'transparent',
        shadowBlur: 0
      },
      visualMap: {
        min: visualMapMin,
        max: visualMapMax,
        left: '2%',
        bottom: '2%',
        text: ['高', '低'],
        calculable: true,
        inRange: {
          color: colorPalette
        },
        textStyle: {
          color: '#475569',
          fontSize: 11
        }
      },
      series: [
        {
          name: metricLabel,
          type: 'map',
          map: 'china',
          roam: true,
          zoom: 1.15,
          top: '8%',
          bottom: '8%',
          itemStyle: {
            borderColor: '#cbd5e1',
            borderWidth: 0.8,
            areaColor: '#f1f5f9'
          },
          label: {
            show: true,
            fontSize: 9,
            color: '#334155',
            formatter: (params: any) => {
              // Only draw province label for clean maps
              return params.name;
            }
          },
          emphasis: {
            label: {
              show: true,
              color: '#0f172a',
              fontWeight: 'bold',
              fontSize: 10
            },
            itemStyle: {
              areaColor: '#fab005',
              borderWidth: 1.5,
              shadowBlur: 5,
              shadowColor: 'rgba(0,0,0,0.15)'
            }
          },
          select: {
            label: {
              show: true,
              color: '#ffffff',
              fontWeight: 'bold'
            },
            itemStyle: {
              areaColor: '#e03131',
              borderWidth: 1.5
            }
          },
          selectedMode: 'single',
          data: mapData
        }
      ]
    };

    // Reflect selection state dynamically
    if (selectedProvince) {
      chart.dispatchAction({
        type: 'select',
        name: selectedProvince
      });
    } else {
      chart.dispatchAction({
        type: 'unselect'
      });
    }

    chart.setOption(option);

    // Setup high-fidelity container resize observation
    const resizeObserver = new ResizeObserver(() => {
      chart.resize();
    });
    if (mapRef.current) {
      resizeObserver.observe(mapRef.current.parentElement as Element);
    }

    return () => {
      resizeObserver.disconnect();
    };
  }, [loading, error, year, metricType, selectedProvince, data]);

  if (loading) {
    return (
      <div className="h-[600px] w-full flex flex-col items-center justify-center bg-slate-50/50 rounded-xl gap-3">
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-teal-600"></div>
        <span className="text-slate-500 text-sm">正在加载中国省级气象分布地图数据库...</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="h-[600px] w-full flex flex-col items-center justify-center bg-red-50/30 rounded-xl gap-2 p-6 text-center">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
        </svg>
        <span className="text-red-700 font-medium text-sm">{error}</span>
        <button onClick={() => window.location.reload()} className="mt-2 text-xs text-teal-700 hover:underline">重新加载页面</button>
      </div>
    );
  }

  return (
    <div className="relative w-full h-[600px]">
      <div ref={mapRef} className="w-full h-full" id="provincial_core_map" />
      
      {selectedProvince && (
        <button
          onClick={() => onSelectProvince(null)}
          className="absolute top-4 right-4 bg-white/95 hover:bg-white text-xs text-slate-600 font-medium px-2.5 py-1.5 rounded-md shadow-xs border border-slate-200 transition-all flex items-center gap-1 cursor-pointer"
        >
          <span>重置地图选中</span>
          <span className="text-slate-400">×</span>
        </button>
      )}
    </div>
  );
}
