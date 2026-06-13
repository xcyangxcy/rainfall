import React from 'react';
import { CloudLightning, MapPin, Calendar, ShieldAlert } from 'lucide-react';
import { HISTORIC_EVENTS, ExtremeEvent } from '../data';

interface ExtremeEventsPanelProps {
  activeYear: number;
  selectedProvince: string | null;
  onSelectEvent: (year: number, province: string) => void;
}

export default function ExtremeEventsPanel({
  activeYear,
  selectedProvince,
  onSelectEvent
}: ExtremeEventsPanelProps) {
  return (
    <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs flex flex-col justify-between">
      <div className="border-b border-slate-100 pb-3 mb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <h3 className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
            <CloudLightning className="h-4.5 w-4.5 text-amber-500 animate-bounce" />
            <span>历史极端降雨与水涝大事记</span>
          </h3>
          <p className="text-[10px] text-slate-400">
            收录 2019-2024 年全国高影响性洪涝突发案例。点击大事记卡片可直接定位年限与省份
          </p>
        </div>
        <div className="text-[10px] text-slate-500 font-semibold bg-slate-100 border border-slate-200 px-2 py-0.5 rounded-md flex items-center gap-1 self-start sm:self-center">
          <ShieldAlert className="h-3.5 w-3.5 text-amber-600 shrink-0" />
          <span>极值联动：点击卡片快速剖析时空状况</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {HISTORIC_EVENTS.map((event) => {
          const isYearActive = activeYear === event.year;
          const isProvinceActive = selectedProvince === event.province;
          const isFullyHighlighted = isYearActive && (selectedProvince === null || isProvinceActive);

          return (
            <div
              key={event.year}
              onClick={() => onSelectEvent(event.year, event.province)}
              className={`group relative rounded-xl p-4.5 border transition-all cursor-pointer flex flex-col justify-between gap-3 text-left ${
                isFullyHighlighted
                  ? 'bg-amber-50/50 border-amber-450 ring-2 ring-amber-400 shadow-md shadow-amber-500/5'
                  : 'bg-slate-50/30 hover:bg-slate-50 border-slate-200 hover:border-teal-400 hover:shadow-xs'
              }`}
              id={`historic_event_card_${event.year}`}
            >
              <div className="space-y-2">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-1.5">
                    <span className="text-[9px] font-bold font-mono tracking-wider text-amber-700 bg-amber-100/85 px-2 py-0.5 rounded">
                      {event.badge}
                    </span>
                    <span className="text-[10px] font-semibold text-slate-400 font-mono flex items-center gap-0.5">
                      <Calendar className="h-3 w-3" />
                      {event.date}
                    </span>
                  </div>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded flex items-center gap-0.5 ${
                    isYearActive ? 'bg-teal-700 text-white' : 'bg-slate-200 text-slate-600'
                  }`}>
                    {event.year} 年
                  </span>
                </div>

                <h4 className="text-xs font-bold text-slate-900 group-hover:text-teal-700 transition-colors flex items-center gap-1 flex-wrap">
                  {event.title}
                </h4>

                <p className="text-[11px] text-slate-500 leading-normal line-clamp-3">
                  {event.description}
                </p>
              </div>

              <div className="pt-2 border-t border-slate-100/80 flex items-center justify-between text-[10px] flex-wrap gap-1.5">
                <span className="flex items-center gap-0.5 text-teal-700 font-bold bg-teal-50 px-1.5 py-0.5 rounded">
                  💦 {event.rainStat}
                </span>
                <span className="flex items-center gap-0.5 text-rose-700 font-bold bg-rose-50 px-1.5 py-0.5 rounded">
                  📈 {event.damageStat}
                </span>
                <span className={`flex items-center gap-0.5 text-[9px] font-semibold px-2 py-0.5 rounded ${
                  isProvinceActive ? 'bg-orange-600 text-white' : 'bg-slate-100 text-slate-600'
                }`}>
                  <MapPin className="h-2.5 w-2.5" />
                  {event.province}
                </span>
              </div>

              {isFullyHighlighted && (
                <div className="absolute -top-1.5 -right-1.5 w-3 h-3 bg-amber-500 rounded-full border-2 border-white animate-pulse" />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
