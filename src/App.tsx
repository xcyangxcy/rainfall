import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  CloudRain,
  AlertTriangle,
  Home,
  Play,
  Pause,
  RefreshCw,
  MapPin,
  Globe,
  ChevronRight,
  Flame,
  Info
} from 'lucide-react';

import ChinaMap from './components/ChinaMap';
import RankChart from './components/RankChart';
import ScatterChart from './components/ScatterChart';
import MainTrendChart from './components/MainTrendChart';
import MetricCard from './components/MetricCard';
import ExtremeEventsPanel from './components/ExtremeEventsPanel';

import {
  YEARS,
  GLOBAL_YEARLY_DATA,
  PROVINCES_MAP
} from './data';

export default function App() {
  const [activeYear, setActiveYear] = useState<number>(2024);
  const [activeMetric, setActiveMetric] = useState<'rainfall' | 'affected' | 'destroyed' | 'collapsed'>('rainfall');
  const [selectedProvince, setSelectedProvince] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const loopTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Auto-play chronos loop
  useEffect(() => {
    if (isPlaying) {
      loopTimerRef.current = setInterval(() => {
        setActiveYear((prevYear) => {
          const currentIndex = YEARS.indexOf(prevYear);
          const nextIndex = (currentIndex + 1) % YEARS.length;
          return YEARS[nextIndex];
        });
      }, 3000);
    } else {
      if (loopTimerRef.current) {
        clearInterval(loopTimerRef.current);
        loopTimerRef.current = null;
      }
    }

    return () => {
      if (loopTimerRef.current) clearInterval(loopTimerRef.current);
    };
  }, [isPlaying]);

  // Aggregate stats based on active scope (either National average or Selected Province)
  const currentProvincesData = PROVINCES_MAP[activeYear] || [];
  const activeProvinceData = selectedProvince
    ? currentProvincesData.find(p => p.name === selectedProvince || p.name.includes(selectedProvince))
    : null;

  // National Summary
  const nationalSum = GLOBAL_YEARLY_DATA[activeYear];

  // Calculated display metrics
  const displays = {
    rainfall: activeProvinceData ? `${activeProvinceData.rainfall.toFixed(1)} mm` : `${nationalSum.rainfall.toFixed(1)} mm`,
    affected: activeProvinceData ? `${activeProvinceData.affected.toFixed(1)} 千公顷` : `${nationalSum.affected.toFixed(1)} 千公顷`,
    destroyed: activeProvinceData ? `${activeProvinceData.destroyed.toFixed(1)} 千公顷` : `${nationalSum.destroyed.toFixed(1)} 千公顷`,
    collapsed: activeProvinceData ? `${activeProvinceData.collapsed.toFixed(1)} 万间` : `${nationalSum.collapsed.toFixed(1)} 万间`
  };


  return (
    <div className="bg-slate-50 min-h-screen text-slate-800 font-sans selection:bg-teal-500 selection:text-white pb-12 antialiased">
      {/* Premium Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-gradient-to-tr from-teal-700 to-teal-500 rounded-xl text-white shadow-md shadow-teal-500/10">
              <CloudRain className="h-6 w-6 animate-pulse" />
            </div>
            <div>
              <h1 className="text-xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
                中国降水量与洪涝灾害关系研究系统
              </h1>
              <p className="text-xs text-slate-500">
                19-24 周期内降水量偏离轨迹与农作物/住宅损耗关联分析
              </p>
            </div>
          </div>
          
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6 space-y-6">
        {/* Core Controls Dashboard */}
        <section className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs space-y-4">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            {/* Year Selector */}
            <div className="space-y-1.5">
              <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1">
                <span>时空时间轴选择</span>
              </label>
              <div className="flex items-center gap-1.5 flex-wrap">
                {YEARS.map((year) => (
                  <button
                    key={year}
                    onClick={() => {
                      setActiveYear(year);
                      setIsPlaying(false);
                    }}
                    className={`px-4 py-2 text-xs font-bold font-mono rounded-lg transition-all border cursor-pointer ${
                      activeYear === year
                        ? 'bg-teal-700 text-white border-teal-700 shadow-md shadow-teal-700/15'
                        : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50 hover:text-slate-800'
                    }`}
                  >
                    {year} 年
                  </button>
                ))}
              </div>
            </div>

            {/* Loop controls */}
            <div className="flex items-center gap-3">
              <button
                onClick={() => setIsPlaying(!isPlaying)}
                className={`px-4.5 py-2 rounded-lg text-xs font-semibold flex items-center gap-2 border transition-all cursor-pointer ${
                  isPlaying
                    ? 'bg-amber-500 text-white border-amber-500 shadow-md shadow-amber-500/15'
                    : 'bg-slate-800 text-white border-slate-800 hover:bg-slate-700 shadow-md shadow-slate-800/10'
                }`}
              >
                {isPlaying ? (
                  <>
                    <Pause className="h-3.5 w-3.5" />
                    <span>暂停时间轴循环</span>
                  </>
                ) : (
                  <>
                    <Play className="h-3.5 w-3.5" />
                    <span>启动时间轴循环 (3s)</span>
                  </>
                )}
              </button>

              <button
                onClick={() => {
                  setSelectedProvince(null);
                  setActiveYear(2024);
                  setActiveMetric('rainfall');
                  setIsPlaying(false);
                }}
                title="重置筛选项"
                className="p-2 bg-white hover:bg-slate-50 text-slate-600 border border-slate-200 rounded-lg hover:text-rose-600 hover:border-rose-100 transition-all cursor-pointer"
              >
                <RefreshCw className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Region Spotlight Banner */}
          <div className="bg-slate-50 rounded-xl p-3 px-4 flex flex-col md:flex-row md:items-center justify-between border border-slate-100 gap-3">
            <div className="flex items-center gap-2">
              <div className="p-1 bg-teal-100 text-teal-800 rounded">
                {selectedProvince ? <MapPin className="h-4 w-4" /> : <Globe className="h-4 w-4" />}
              </div>
              <p className="text-xs text-slate-600">
                当前视图探针定位：
                <span className="font-bold text-slate-900 border-b border-dashed border-teal-600/30 pb-0.5">
                  {selectedProvince ? `${selectedProvince} 省` : '全国总体概览'}
                </span>
              </p>
            </div>

          </div>
        </section>

        {/* Dynamic Metric Selection Tabs & Small Information notice */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
              <span>防减灾指标监控器</span>
              <span className="text-[10px] text-slate-400 font-normal">点击切换图表关联统计</span>
            </h2>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <button
              onClick={() => setActiveMetric('rainfall')}
              className="text-left cursor-pointer w-full"
            >
              <MetricCard
                title="降雨观测指数"
                value={displays.rainfall}
                subtitle={`${activeYear}年 年累积平均`}
                icon={<CloudRain className="h-5 w-5 text-teal-800" />}
                color={activeMetric === 'rainfall' ? 'bg-teal-500/20 ring-2 ring-teal-500' : 'bg-teal-50'}
              />
            </button>
            <button
              onClick={() => setActiveMetric('affected')}
              className="text-left cursor-pointer w-full"
            >
              <MetricCard
                title="作物受灾总面积"
                value={displays.affected}
                subtitle={`${activeYear}年 受灾农用耕地`}
                icon={<AlertTriangle className="h-5 w-5 text-amber-800" />}
                color={activeMetric === 'affected' ? 'bg-amber-500/20 ring-2 ring-amber-500' : 'bg-amber-50'}
              />
            </button>
            <button
              onClick={() => setActiveMetric('destroyed')}
              className="text-left cursor-pointer w-full"
            >
              <MetricCard
                title="作物绝对绝收面积"
                value={displays.destroyed}
                subtitle={`${activeYear}年 重创颗粒无收`}
                icon={<Flame className="h-5 w-5 text-purple-800" />}
                color={activeMetric === 'destroyed' ? 'bg-purple-500/20 ring-2 ring-purple-500' : 'bg-purple-50'}
              />
            </button>
            <button
              onClick={() => setActiveMetric('collapsed')}
              className="text-left cursor-pointer w-full"
            >
              <MetricCard
                title="住宅安全受创量"
                value={displays.collapsed}
                subtitle={`${activeYear}年 洪涝冲垮房屋数`}
                icon={<Home className="h-5 w-5 text-rose-800" />}
                color={activeMetric === 'collapsed' ? 'bg-rose-500/20 ring-2 ring-rose-500' : 'bg-rose-50'}
              />
            </button>
          </div>
        </section>

        {/* Spatial Dimension: China Map & rankings */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* China map wrapper */}
          <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs lg:col-span-7 flex flex-col justify-between">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-4">
              <div>
                <h3 className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
                  <span>中国气象水肥防患地图</span>
                </h3>
                <p className="text-[10px] text-slate-400">
                  当前处于：{activeYear} 年 {activeMetric === 'rainfall' ? '年降雨量累计(mm)' : activeMetric === 'collapsed' ? '倒塌房屋数(万间)' : activeMetric === 'destroyed' ? '农作物颗粒无收绝收(千公顷)' : '农田水涝受灾面积(千公顷)'} 维度
                </p>
              </div>
              <div className="text-[10px] text-slate-500 font-semibold bg-slate-100 border border-slate-200 px-2 py-0.5 rounded-md flex items-center gap-1">
                <Info className="h-3.5 w-3.5 text-teal-600 shrink-0" />
                <span>可缩放拖拽地图，直接点击省份切换详情</span>
              </div>
            </div>

            <div className="grow">
              <ChinaMap
                year={activeYear}
                metricType={activeMetric}
                selectedProvince={selectedProvince}
                onSelectProvince={setSelectedProvince}
                data={currentProvincesData}
              />
            </div>
          </div>

          {/* Ranking Top-Provinces */}
          <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs lg:col-span-5 flex flex-col h-[670px] justify-between">
            <div className="border-b border-slate-100 pb-3 mb-2 flex items-center justify-between">
              <div>
                <h3 className="text-sm font-bold text-slate-900">省级排外序列</h3>
                <p className="text-[10px] text-slate-400">全国不参与计算，仅评估各省级水淹水涝排洪重灾区</p>
              </div>
            </div>
            <div className="grow">
              <RankChart
                year={activeYear}
                metricType={activeMetric}
                data={currentProvincesData}
              />
            </div>
          </div>
        </section>

        {/* Historic Extreme Rainstorms & Flooding Events Chronicles */}
        <section className="grid grid-cols-1">
          <ExtremeEventsPanel
            activeYear={activeYear}
            selectedProvince={selectedProvince}
            onSelectEvent={(yr, provinceName) => {
              setActiveYear(yr);
              setSelectedProvince(provinceName);
              setIsPlaying(false);
            }}
          />
        </section>

        {/* Temporal Axis & Scatter Plot */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Dual tracks trend line */}
          <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs h-[420px] flex flex-col justify-between">
            <div className="border-b border-slate-100 pb-3 mb-3 flex items-center justify-between">
              <div>
                <h3 className="text-sm font-bold text-slate-900">
                  {selectedProvince ? `【${selectedProvince}】省雨洪峰值耦合周期观察` : '全国降水量与各灾损双轴周期波动趋势'}
                </h3>
                <p className="text-[10px] text-slate-400">
                  跟踪 2019-2024 年气象降水量与活性损失波度的同歩性
                </p>
              </div>
              {selectedProvince && (
                <button
                  onClick={() => setSelectedProvince(null)}
                  className="text-[10px] text-teal-700 hover:underline cursor-pointer"
                >
                  切回全国大区视角
                </button>
              )}
            </div>
            <div className="grow">
              <MainTrendChart
                selectedProvince={selectedProvince}
                metricType={activeMetric === 'rainfall' ? 'affected' : activeMetric}
              />
            </div>
          </div>

          {/* Correlation Scatter plot */}
          <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs h-[420px] flex flex-col justify-between">
            <div className="border-b border-slate-100 pb-3 mb-3">
              <h3 className="text-sm font-bold text-slate-900">降雨灾损高位爆发阈值离散度</h3>
              <p className="text-[10px] text-slate-400">
                识别过载水灾的受灾特异离群值省份，圆圈面积正比于灾情损耗
              </p>
            </div>
            <div className="grow">
              <ScatterChart
                year={activeYear}
                metricType={activeMetric === 'rainfall' ? 'affected' : activeMetric}
                data={currentProvincesData}
              />
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
