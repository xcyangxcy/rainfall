export interface ProvinceYearlyMetric {
  name: string;
  rainfall: number;      // mm
  affected: number;      // Crop affected area (千公顷)
  destroyed: number;     // Crop absolute loss area (千公顷)
  collapsed: number;     // Collapsed houses (万间)
}

export const YEARS = [2019, 2020, 2021, 2022, 2023, 2024];

export const GLOBAL_YEARLY_DATA: Record<number, { rainfall: number; affected: number; destroyed: number; collapsed: number }> = {
  2019: { rainfall: 651.3, affected: 6680.4, destroyed: 1321.5, collapsed: 10.3 },
  2020: { rainfall: 706.5, affected: 7190.0, destroyed: 1321.7, collapsed: 9.0 },
  2021: { rainfall: 691.6, affected: 4760.43, destroyed: 872.35, collapsed: 15.2 },
  2022: { rainfall: 631.5, affected: 3413.73, destroyed: 492.65, collapsed: 3.13 },
  2023: { rainfall: 642.8, affected: 4633.3, destroyed: 559.0, collapsed: 13.0 },
  2024: { rainfall: 717.7, affected: 6035.8, destroyed: 850.4, collapsed: 5.7 }
};

export const PROVINCES_MAP: Record<number, ProvinceYearlyMetric[]> = {
  2019: [
    { name: '北京', rainfall: 506.0, affected: 0.2, destroyed: 0.0, collapsed: 0.0 },
    { name: '天津', rainfall: 436.2, affected: 0.0, destroyed: 0.0, collapsed: 0.0 },
    { name: '河北', rainfall: 442.7, affected: 41.5, destroyed: 4.3, collapsed: 0.0 },
    { name: '山西', rainfall: 458.1, affected: 71.5, destroyed: 6.1, collapsed: 0.2 },
    { name: '内蒙古', rainfall: 279.5, affected: 222.8, destroyed: 22.3, collapsed: 0.0 },
    { name: '辽宁', rainfall: 687.2, affected: 257.3, destroyed: 30.4, collapsed: 0.0 },
    { name: '吉林', rainfall: 679.3, affected: 286.1, destroyed: 46.3, collapsed: 0.1 },
    { name: '黑龙江', rainfall: 728.3, affected: 2744.8, destroyed: 669.3, collapsed: 0.3 },
    { name: '上海', rainfall: 1389.2, affected: 0.8, destroyed: 0.0, collapsed: 0.0 },
    { name: '江苏', rainfall: 798.5, affected: 0.0, destroyed: 13.2, collapsed: 0.0 },
    { name: '浙江', rainfall: 1950.3, affected: 38.9, destroyed: 4.0, collapsed: 0.2 },
    { name: '安徽', rainfall: 935.8, affected: 24.0, destroyed: 0.7, collapsed: 0.0 },
    { name: '福建', rainfall: 1730.7, affected: 93.6, destroyed: 18.5, collapsed: 0.8 },
    { name: '江西', rainfall: 1710.0, affected: 671.0, destroyed: 122.7, collapsed: 1.6 },
    { name: '山东', rainfall: 558.9, affected: 303.1, destroyed: 110.4, collapsed: 2.0 },
    { name: '河南', rainfall: 529.1, affected: 86.9, destroyed: 3.1, collapsed: 0.0 },
    { name: '湖北', rainfall: 893.5, affected: 219.0, destroyed: 22.7, collapsed: 0.1 },
    { name: '湖南', rainfall: 1498.5, affected: 606.8, destroyed: 121.5, collapsed: 1.8 },
    { name: '广东', rainfall: 1993.6, affected: 83.5, destroyed: 3.0, collapsed: 0.6 },
    { name: '广西', rainfall: 1602.7, affected: 190.6, destroyed: 21.8, collapsed: 0.6 },
    { name: '海南', rainfall: 1594.4, affected: 0.0, destroyed: 0.0, collapsed: 0.0 },
    { name: '重庆', rainfall: 1106.8, affected: 31.0, destroyed: 4.8, collapsed: 0.3 },
    { name: '四川', rainfall: 953.2, affected: 237.7, destroyed: 30.5, collapsed: 0.9 },
    { name: '贵州', rainfall: 1246.1, affected: 125.8, destroyed: 20.9, collapsed: 0.1 },
    { name: '云南', rainfall: 1008.0, affected: 80.3, destroyed: 12.2, collapsed: 0.1 },
    { name: '西藏', rainfall: 596.3, affected: 3.0, destroyed: 0.3, collapsed: 0.1 },
    { name: '陕西', rainfall: 759.4, affected: 126.9, destroyed: 23.9, collapsed: 0.3 },
    { name: '甘肃', rainfall: 362.1, affected: 92.4, destroyed: 2.8, collapsed: 0.2 },
    { name: '青海', rainfall: 374.0, affected: 21.0, destroyed: 2.4, collapsed: 0.0 },
    { name: '宁夏', rainfall: 345.7, affected: 3.6, destroyed: 1.4, collapsed: 0.0 },
    { name: '新疆', rainfall: 174.7, affected: 16.3, destroyed: 2.0, collapsed: 0.0 }
  ],
  2020: [
    { name: '北京', rainfall: 560.0, affected: 0.0, destroyed: 0.0, collapsed: 0.0 },
    { name: '天津', rainfall: 534.4, affected: 0.0, destroyed: 0.0, collapsed: 0.0 },
    { name: '河北', rainfall: 546.7, affected: 20.1, destroyed: 2.1, collapsed: 0.0 },
    { name: '山西', rainfall: 561.3, affected: 62.7, destroyed: 9.6, collapsed: 0.2 },
    { name: '内蒙古', rainfall: 311.2, affected: 128.1, destroyed: 16.4, collapsed: 0.0 },
    { name: '辽宁', rainfall: 748.0, affected: 50.5, destroyed: 2.9, collapsed: 0.0 },
    { name: '吉林', rainfall: 769.1, affected: 40.4, destroyed: 5.4, collapsed: 0.0 },
    { name: '黑龙江', rainfall: 723.1, affected: 576.6, destroyed: 66.4, collapsed: 0.0 },
    { name: '上海', rainfall: 1554.6, affected: 0.0, destroyed: 0.0, collapsed: 0.0 },
    { name: '江苏', rainfall: 1236.0, affected: 123.6, destroyed: 19.7, collapsed: 0.1 },
    { name: '浙江', rainfall: 1701.0, affected: 42.1, destroyed: 4.6, collapsed: 0.1 },
    { name: '安徽', rainfall: 1665.6, affected: 1221.3, destroyed: 393.7, collapsed: 0.6 },
    { name: '福建', rainfall: 1439.1, affected: 16.1, destroyed: 1.7, collapsed: 0.0 },
    { name: '江西', rainfall: 1853.1, affected: 902.0, destroyed: 202.7, collapsed: 0.7 },
    { name: '山东', rainfall: 838.1, affected: 171.9, destroyed: 14.3, collapsed: 0.3 },
    { name: '河南', rainfall: 874.3, affected: 505.7, destroyed: 35.8, collapsed: 0.2 },
    { name: '湖北', rainfall: 1642.6, affected: 1503.2, destroyed: 251.1, collapsed: 1.0 },
    { name: '湖南', rainfall: 1726.8, affected: 659.2, destroyed: 98.7, collapsed: 0.7 },
    { name: '广东', rainfall: 1574.1, affected: 59.1, destroyed: 7.8, collapsed: 0.2 },
    { name: '广西', rainfall: 1669.4, affected: 129.6, destroyed: 15.9, collapsed: 0.3 },
    { name: '海南', rainfall: 1641.1, affected: 6.9, destroyed: 0.2, collapsed: 0.0 },
    { name: '重庆', rainfall: 1435.6, affected: 127.7, destroyed: 28.4, collapsed: 0.9 },
    { name: '四川', rainfall: 1055.0, affected: 359.6, destroyed: 57.4, collapsed: 1.8 },
    { name: '贵州', rainfall: 1417.4, affected: 149.5, destroyed: 32.7, collapsed: 0.3 },
    { name: '云南', rainfall: 1157.2, affected: 147.1, destroyed: 24.7, collapsed: 0.1 },
    { name: '西藏', rainfall: 600.6, affected: 3.1, destroyed: 0.7, collapsed: 0.1 },
    { name: '陕西', rainfall: 690.5, affected: 62.5, destroyed: 14.9, collapsed: 0.3 },
    { name: '甘肃', rainfall: 334.4, affected: 74.7, destroyed: 11.6, collapsed: 1.1 },
    { name: '青海', rainfall: 367.1, affected: 22.4, destroyed: 0.2, collapsed: 0.0 },
    { name: '宁夏', rainfall: 309.7, affected: 15.1, destroyed: 0.1, collapsed: 0.0 },
    { name: '新疆', rainfall: 141.7, affected: 9.2, destroyed: 2.0, collapsed: 0.0 }
  ],
  2021: [
    { name: '北京', rainfall: 924.0, affected: 3.80, destroyed: 0.20, collapsed: 0.0 },
    { name: '天津', rainfall: 984.1, affected: 2.31, destroyed: 0.51, collapsed: 0.0 },
    { name: '河北', rainfall: 790.3, affected: 210.77, destroyed: 51.36, collapsed: 0.10 },
    { name: '山西', rainfall: 733.0, affected: 331.32, destroyed: 50.38, collapsed: 4.88 },
    { name: '内蒙古', rainfall: 343.7, affected: 520.19, destroyed: 54.31, collapsed: 0.03 },
    { name: '辽宁', rainfall: 933.0, affected: 52.53, destroyed: 4.58, collapsed: 0.01 },
    { name: '吉林', rainfall: 710.4, affected: 135.00, destroyed: 4.35, collapsed: 0.02 },
    { name: '黑龙江', rainfall: 647.7, affected: 408.09, destroyed: 145.04, collapsed: 0.02 },
    { name: '上海', rainfall: 1474.5, affected: 0.0, destroyed: 0.0, collapsed: 0.0 },
    { name: '江苏', rainfall: 1190.3, affected: 2.34, destroyed: 0.0, collapsed: 0.0 },
    { name: '浙江', rainfall: 1992.5, affected: 13.25, destroyed: 1.42, collapsed: 0.10 },
    { name: '安徽', rainfall: 1291.6, affected: 98.44, destroyed: 7.55, collapsed: 0.01 },
    { name: '福建', rainfall: 1477.1, affected: 23.08, destroyed: 3.62, collapsed: 0.04 },
    { name: '江西', rainfall: 1587.4, affected: 173.77, destroyed: 9.54, collapsed: 0.03 },
    { name: '山东', rainfall: 979.9, affected: 27.59, destroyed: 0.19, collapsed: 0.0 },
    { name: '河南', rainfall: 1127.7, affected: 1268.50, destroyed: 315.24, collapsed: 4.49 },
    { name: '湖北', rainfall: 1269.0, affected: 371.96, destroyed: 55.21, collapsed: 0.31 },
    { name: '湖南', rainfall: 1490.1, affected: 272.36, destroyed: 36.66, collapsed: 0.55 },
    { name: '广东', rainfall: 1420.9, affected: 8.93, destroyed: 0.74, collapsed: 0.02 },
    { name: '广西', rainfall: 1383.1, affected: 30.04, destroyed: 3.05, collapsed: 0.07 },
    { name: '海南', rainfall: 1881.4, affected: 1.01, destroyed: 0.19, collapsed: 0.0 },
    { name: '重庆', rainfall: 1404.3, affected: 52.81, destroyed: 11.90, collapsed: 0.48 },
    { name: '四川', rainfall: 1004.7, affected: 243.97, destroyed: 39.33, collapsed: 0.87 },
    { name: '贵州', rainfall: 1227.3, affected: 81.22, destroyed: 12.73, collapsed: 0.03 },
    { name: '云南', rainfall: 1123.9, affected: 88.22, destroyed: 13.37, collapsed: 0.02 },
    { name: '西藏', rainfall: 578.7, affected: 1.51, destroyed: 0.34, collapsed: 0.02 },
    { name: '陕西', rainfall: 954.6, affected: 268.23, destroyed: 46.58, collapsed: 2.33 },
    { name: '甘肃', rainfall: 288.5, affected: 40.18, destroyed: 3.57, collapsed: 0.76 },
    { name: '青海', rainfall: 356.2, affected: 3.59, destroyed: 0.19, collapsed: 0.01 },
    { name: '宁夏', rainfall: 273.5, affected: 5.80, destroyed: 0.09, collapsed: 0.0 },
    { name: '新疆', rainfall: 161.7, affected: 19.62, destroyed: 0.11, collapsed: 0.0 }
  ],
  2022: [
    { name: '北京', rainfall: 482.1, affected: 0.0, destroyed: 0.0, collapsed: 0.0 },
    { name: '天津', rainfall: 584.7, affected: 0.0, destroyed: 0.0, collapsed: 0.0 },
    { name: '河北', rainfall: 508.1, affected: 25.32, destroyed: 1.94, collapsed: 0.0 },
    { name: '山西', rainfall: 592.5, affected: 142.38, destroyed: 13.82, collapsed: 0.09 },
    { name: '内蒙古', rainfall: 271.8, affected: 497.75, destroyed: 72.11, collapsed: 0.03 },
    { name: '辽宁', rainfall: 914.6, affected: 763.42, destroyed: 149.31, collapsed: 0.02 },
    { name: '吉林', rainfall: 820.7, affected: 166.59, destroyed: 16.53, collapsed: 0.0 },
    { name: '黑龙江', rainfall: 578.8, affected: 52.93, destroyed: 22.93, collapsed: 0.0 },
    { name: '上海', rainfall: 1072.8, affected: 0.0, destroyed: 0.0, collapsed: 0.0 },
    { name: '江苏', rainfall: 813.3, affected: 0.0, destroyed: 0.0, collapsed: 0.0 },
    { name: '浙江', rainfall: 1567.0, affected: 22.06, destroyed: 1.68, collapsed: 0.03 },
    { name: '安徽', rainfall: 979.8, affected: 19.06, destroyed: 1.33, collapsed: 0.0 },
    { name: '福建', rainfall: 1712.4, affected: 60.42, destroyed: 6.52, collapsed: 0.51 },
    { name: '江西', rainfall: 1599.3, affected: 291.87, destroyed: 37.70, collapsed: 0.14 },
    { name: '山东', rainfall: 878.0, affected: 22.33, destroyed: 0.58, collapsed: 0.04 },
    { name: '河南', rainfall: 621.7, affected: 36.24, destroyed: 3.57, collapsed: 0.01 },
    { name: '湖北', rainfall: 987.2, affected: 117.80, destroyed: 5.39, collapsed: 0.05 },
    { name: '湖南', rainfall: 1305.3, affected: 346.16, destroyed: 40.04, collapsed: 0.41 },
    { name: '广东', rainfall: 2114.3, affected: 112.90, destroyed: 26.43, collapsed: 0.49 },
    { name: '广西', rainfall: 1696.7, affected: 210.77, destroyed: 21.43, collapsed: 0.46 },
    { name: '海南', rainfall: 2068.6, affected: 0.18, destroyed: 0.03, collapsed: 0.0 },
    { name: '重庆', rainfall: 945.2, affected: 27.01, destroyed: 3.93, collapsed: 0.06 },
    { name: '四川', rainfall: 842.7, affected: 54.46, destroyed: 9.09, collapsed: 0.16 },
    { name: '贵州', rainfall: 1016.6, affected: 69.72, destroyed: 9.73, collapsed: 0.07 },
    { name: '云南', rainfall: 1173.8, affected: 117.58, destroyed: 15.98, collapsed: 0.04 },
    { name: '西藏', rainfall: 538.7, affected: 1.67, destroyed: 0.32, collapsed: 0.01 },
    { name: '陕西', rainfall: 671.1, affected: 159.33, destroyed: 25.27, collapsed: 0.08 },
    { name: '甘肃', rainfall: 253.6, affected: 59.70, destroyed: 4.72, collapsed: 0.39 },
    { name: '青海', rainfall: 341.1, affected: 13.44, destroyed: 1.43, collapsed: 0.02 },
    { name: '宁夏', rainfall: 253.7, affected: 17.82, destroyed: 0.48, collapsed: 0.01 },
    { name: '新疆', rainfall: 141.3, affected: 4.82, destroyed: 0.36, collapsed: 0.01 }
  ],
  2023: [
    { name: '北京', rainfall: 727.0, affected: 14.5, destroyed: 7.2, collapsed: 1.60 },
    { name: '天津', rainfall: 607.5, affected: 26.2, destroyed: 10.4, collapsed: 0.03 },
    { name: '河北', rainfall: 584.2, affected: 375.9, destroyed: 182.9, collapsed: 8.73 },
    { name: '山西', rainfall: 558.8, affected: 67.0, destroyed: 4.5, collapsed: 0.05 },
    { name: '内蒙古', rainfall: 260.8, affected: 389.5, destroyed: 71.7, collapsed: 0.01 },
    { name: '辽宁', rainfall: 665.1, affected: 32.5, destroyed: 3.6, collapsed: 0.01 },
    { name: '吉林', rainfall: 730.7, affected: 227.8, destroyed: 12.6, collapsed: 0.27 },
    { name: '黑龙江', rainfall: 621.6, affected: 396.1, destroyed: 166.9, collapsed: 1.51 },
    { name: '上海', rainfall: 1280.5, affected: 0.0, destroyed: 0.0, collapsed: 0.0 },
    { name: '江苏', rainfall: 1132.8, affected: 23.8, destroyed: 3.6, collapsed: 0.01 },
    { name: '浙江', rainfall: 1419.9, affected: 2.9, destroyed: 0.4, collapsed: 0.01 },
    { name: '安徽', rainfall: 1160.8, affected: 27.3, destroyed: 0.6, collapsed: 0.01 },
    { name: '福建', rainfall: 1636.8, affected: 18.7, destroyed: 1.8, collapsed: 0.01 },
    { name: '江西', rainfall: 1641.5, affected: 176.9, destroyed: 5.8, collapsed: 0.01 },
    { name: '山东', rainfall: 688.6, affected: 10.7, destroyed: 0.3, collapsed: 0.01 },
    { name: '河南', rainfall: 1035.5, affected: 1943.8, destroyed: 11.8, collapsed: 0.01 },
    { name: '湖北', rainfall: 1278.7, affected: 288.3, destroyed: 14.1, collapsed: 0.04 },
    { name: '湖南', rainfall: 1267.3, affected: 103.5, destroyed: 10.6, collapsed: 0.11 },
    { name: '广东', rainfall: 1892.5, affected: 5.6, destroyed: 0.4, collapsed: 0.02 },
    { name: '广西', rainfall: 1433.7, affected: 40.8, destroyed: 2.2, collapsed: 0.11 },
    { name: '海南', rainfall: 1836.7, affected: 0.8, destroyed: 0.1, collapsed: 0.01 },
    { name: '重庆', rainfall: 1376.1, affected: 81.0, destroyed: 10.2, collapsed: 0.18 },
    { name: '四川', rainfall: 897.9, affected: 96.3, destroyed: 7.9, collapsed: 0.15 },
    { name: '贵州', rainfall: 1000.7, affected: 39.2, destroyed: 4.6, collapsed: 0.02 },
    { name: '云南', rainfall: 1050.3, affected: 74.8, destroyed: 10.2, collapsed: 0.01 },
    { name: '西藏', rainfall: 582.1, affected: 3.9, destroyed: 0.5, collapsed: 0.04 },
    { name: '陕西', rainfall: 786.0, affected: 134.4, destroyed: 13.4, collapsed: 0.06 },
    { name: '甘肃', rainfall: 262.4, affected: 26.2, destroyed: 0.7, collapsed: 0.03 },
    { name: '青海', rainfall: 370.5, affected: 3.2, destroyed: 0.1, collapsed: 0.01 },
    { name: '宁夏', rainfall: 252.9, affected: 0.0, destroyed: 0.0, collapsed: 0.0 }, // (寧夏 values missing for 2023, filled with default 0 as crops/houses)
    { name: '新疆', rainfall: 148.1, affected: 1.7, destroyed: 0.1, collapsed: 0.01 }
  ],
  2024: [
    { name: '北京', rainfall: 782.0, affected: 0.03, destroyed: 0.0, collapsed: 0.0 },
    { name: '天津', rainfall: 802.9, affected: 1.5, destroyed: 0.2, collapsed: 0.01 },
    { name: '河北', rainfall: 659.3, affected: 117.3, destroyed: 13.0, collapsed: 0.02 },
    { name: '山西', rainfall: 560.3, affected: 16.2, destroyed: 1.0, collapsed: 0.01 },
    { name: '内蒙古', rainfall: 362.5, affected: 1040.5, destroyed: 114.8, collapsed: 0.06 },
    { name: '辽宁', rainfall: 917.4, affected: 648.6, destroyed: 138.8, collapsed: 0.16 },
    { name: '吉林', rainfall: 846.6, affected: 142.0, destroyed: 22.6, collapsed: 0.07 },
    { name: '黑龙江', rainfall: 618.2, affected: 84.4, destroyed: 16.5, collapsed: 0.04 },
    { name: '上海', rainfall: 1487.1, affected: 0.0, destroyed: 0.0, collapsed: 0.0 },
    { name: '江苏', rainfall: 1221.0, affected: 2.9, destroyed: 0.7, collapsed: 0.00 },
    { name: '浙江', rainfall: 1863.9, affected: 22.1, destroyed: 3.5, collapsed: 0.06 },
    { name: '安徽', rainfall: 1275.4, affected: 168.9, destroyed: 19.1, collapsed: 0.06 },
    { name: '福建', rainfall: 1885.3, affected: 66.3, destroyed: 8.7, collapsed: 0.34 },
    { name: '江西', rainfall: 1879.9, affected: 354.7, destroyed: 33.2, collapsed: 0.04 },
    { name: '山东', rainfall: 891.7, affected: 44.1, destroyed: 3.3, collapsed: 0.06 },
    { name: '河南', rainfall: 817.7, affected: 1275.0, destroyed: 259.0, collapsed: 0.27 },
    { name: '湖北', rainfall: 1088.3, affected: 307.6, destroyed: 18.7, collapsed: 0.01 },
    { name: '湖南', rainfall: 1642.1, affected: 936.1, destroyed: 99.5, collapsed: 1.80 },
    { name: '广东', rainfall: 2190.8, affected: 95.8, destroyed: 14.7, collapsed: 1.49 },
    { name: '广西', rainfall: 1823.0, affected: 122.9, destroyed: 6.3, collapsed: 0.12 },
    { name: '海南', rainfall: 2229.2, affected: 0.04, destroyed: 0.02, collapsed: 0.00 },
    { name: '重庆', rainfall: 1074.4, affected: 65.5, destroyed: 12.7, collapsed: 0.14 },
    { name: '四川', rainfall: 940.7, affected: 103.1, destroyed: 11.1, collapsed: 0.25 },
    { name: '贵州', rainfall: 1240.3, affected: 77.5, destroyed: 7.1, collapsed: 0.03 },
    { name: '云南', rainfall: 1193.8, affected: 133.0, destroyed: 18.1, collapsed: 0.01 },
    { name: '西藏', rainfall: 578.7, affected: 2.1, destroyed: 0.4, collapsed: 0.03 },
    { name: '陕西', rainfall: 671.2, affected: 104.7, destroyed: 21.0, collapsed: 0.43 },
    { name: '甘肃', rainfall: 311.8, affected: 53.2, destroyed: 2.3, collapsed: 0.12 },
    { name: '青海', rainfall: 389.5, affected: 24.3, destroyed: 1.2, collapsed: 0.06 },
    { name: '宁夏', rainfall: 399.1, affected: 13.5, destroyed: 1.4, collapsed: 0.01 },
    { name: '新疆', rainfall: 189.9, affected: 11.8, destroyed: 1.6, collapsed: 0.00 }
  ]
};

// Return full history of one province across all years
export function getProvinceHistory(provinceName: string): { year: number; rainfall: number; affected: number; destroyed: number; collapsed: number }[] {
  return YEARS.map(year => {
    if (provinceName === "全国") {
      const globalRec = GLOBAL_YEARLY_DATA[year];
      return {
        year,
        rainfall: globalRec ? globalRec.rainfall : 0,
        affected: globalRec ? globalRec.affected : 0,
        destroyed: globalRec ? globalRec.destroyed : 0,
        collapsed: globalRec ? globalRec.collapsed : 0,
      };
    }
    const list = PROVINCES_MAP[year] || [];
    const record = list.find(p => p.name === provinceName || p.name.includes(provinceName));
    return {
      year,
      rainfall: record ? record.rainfall : 0,
      affected: record ? record.affected : 0,
      destroyed: record ? record.destroyed : 0,
      collapsed: record ? record.collapsed : 0,
    };
  });
}

// Pearson correlation coefficient calculation
export function calculateCorrelation(x: number[], y: number[]): number {
  const n = x.length;
  if (n === 0 || n !== y.length) return 0;
  
  const meanX = x.reduce((a, b) => a + b, 0) / n;
  const meanY = y.reduce((a, b) => a + b, 0) / n;
  
  let num = 0;
  let denX = 0;
  let denY = 0;
  
  for (let i = 0; i < n; i++) {
    const diffX = x[i] - meanX;
    const diffY = y[i] - meanY;
    num += diffX * diffY;
    denX += diffX * diffX;
    denY += diffY * diffY;
  }
  
  if (denX === 0 || denY === 0) return 0;
  return num / Math.sqrt(denX * denY);
}

export interface ExtremeEvent {
  year: number;
  province: string;
  title: string;
  date: string;
  badge: string;
  description: string;
  rainStat: string;
  damageStat: string;
}

export const HISTORIC_EVENTS: ExtremeEvent[] = [
  {
    year: 2019,
    province: '浙江',
    title: '超强台风“利奇马”重创华东地区',
    date: '2019年8月',
    badge: '超强台风',
    description: '利奇马在浙江温岭登陆，登陆时中心最大风力16级。台风滞留及北上期间，给浙江、江苏、山东等省份带来历史级特大暴雨，导致山洪暴发与多条河流溃堤。',
    rainStat: '累计雨量 > 800 mm',
    damageStat: '浙江作物受灾面积 38.9 千公顷'
  },
  {
    year: 2020,
    province: '安徽',
    title: '长江与淮河流域性特大洪涝灾害',
    date: '2020年6-7月',
    badge: '流域性大洪水',
    description: '南方梅雨季超长并异常偏强，长江、淮河、太湖流域同时暴发大洪水。安徽巢湖水位创新高，启用多处蓄滞洪区进行分洪，农田广泛遭受长期水淹渍涝。',
    rainStat: '总体降雨量较常年梅雨期偏多1.2倍',
    damageStat: '安徽作物受灾面积达 1221 千公顷'
  },
  {
    year: 2021,
    province: '河南',
    title: '21·7 河南郑州极端特大暴雨事件',
    date: '2021年7月',
    badge: '罕见特大暴雨',
    description: '历史罕见的特大降雨袭击河南。郑州单小时最大降水量达 201.9 mm，日降雨量达 624.1 mm。暴雨导致严重城市内涝，农田大面积淹没，民房出现大面积倒塌损毁。',
    rainStat: '郑州单日降雨接近常年全年量',
    damageStat: '河南作物绝收面积达 315.2 千公顷'
  },
  {
    year: 2022,
    province: '广东',
    title: '珠江流域性大洪水与极值“龙舟水”',
    date: '2022年5-6月',
    badge: '龙舟水大暴雨',
    description: '华南进入汛期遭遇多轮极端强降水，广东全省平均雨量创1961年以来历史同期最高。北江暴发特大洪水，大量农用耕地受淹，住宅安全受到巨大压迫。',
    rainStat: '广东年累积降水量极值 2114.3 mm',
    damageStat: '广东作物受淹绝产面积约 26.4 千公顷'
  },
  {
    year: 2023,
    province: '河北',
    title: '“杜苏芮”台风引发海河特大洪水',
    date: '2023年7-8月',
    badge: '台风倒槽停滞暴雨',
    description: '台风残留低压受副高和太行山阻挡，在京津冀地区滞留引发极端暴雨。海河流域多片蓄滞洪区启用，涿州等地积水深重，致使大量农业大棚及民房倒塌。',
    rainStat: '河北邢台最大累计降雨 1003 mm',
    damageStat: '河北全省倒损民房总量 8.73 万间'
  },
  {
    year: 2023,
    province: '河南',
    title: '河南史上最强“烂场雨”与台风暴雨重创农业',
    date: '2023年5-7月',
    badge: '罕见农业复合灾害',
    description: '小麦收割关键期突遇历史罕见的持续连阴“烂场雨”侵害，七月再遭台风“杜苏芮”北上强降雨复合灾损。多重灾害导致全省农用耕地普遍超饱和偏涝。',
    rainStat: '连阴雨+台风暴雨双重夹击',
    damageStat: '河南作物受灾面积高达 1943.8 千公顷'
  },
  {
    year: 2024,
    province: '湖南',
    title: '湘江暴雨洪水与华容县洞庭湖决口',
    date: '2024年6-7月',
    badge: '大江大湖防汛溃堤',
    description: '湖南出现极为频密的区域暴雨过程，多条干流水位全线超警。7月5日湖南华容县团洲垸洞庭湖一线堤防发生决堤，导致村庄、农用耕地遭到洪水吞噬。',
    rainStat: '湖南年降水量冲上 1642.1 mm 高峰',
    damageStat: '湖南作物受灾面积高达 936 千公顷'
  }
];
