import { useState, useMemo } from "react";
import { useNavigate } from "react-router";
import { ArrowLeft, Download, ChevronDown } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, Tooltip, CartesianGrid } from "recharts";

type TimeFilter = "Per Jam" | "Harian" | "Bulanan" | "Tahunan";

const EMOTIONS = [
  { key: "senang", label: "Senang", color: "#4A90E2", emoji: "😊" },
  { key: "marah", label: "Marah", color: "#FF7A59", emoji: "😠" },
  { key: "sedih", label: "Sedih", color: "#123458", emoji: "😢" },
  { key: "netral", label: "Netral", color: "#B0B8C1", emoji: "😐" },
];

const FILTER_TABS: TimeFilter[] = ["Per Jam", "Harian", "Bulanan", "Tahunan"];

const months = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];
const years = ["2023", "2024", "2025", "2026"];

const mockByHour = [
  { id: 1, time: "08:00", duration: "6:00", emotions: { senang: 50, marah: 5, sedih: 15, netral: 30 } },
  { id: 2, time: "09:20", duration: "2:30", emotions: { senang: 35, marah: 20, sedih: 25, netral: 20 } },
  { id: 3, time: "10:45", duration: "4:05", emotions: { senang: 40, marah: 15, sedih: 20, netral: 25 } },
  { id: 4, time: "12:15", duration: "3:10", emotions: { senang: 55, marah: 8, sedih: 12, netral: 25 } },
  { id: 5, time: "14:30", duration: "5:23", emotions: { senang: 45, marah: 10, sedih: 15, netral: 30 } },
];

const mockByDay = [
  { id: 1, date: "1 Jun", emotions: { senang: 35, marah: 15, sedih: 20, netral: 30 } },
  { id: 2, date: "5 Jun", emotions: { senang: 20, marah: 30, sedih: 25, netral: 25 } },
  { id: 3, date: "10 Jun", emotions: { senang: 60, marah: 5, sedih: 10, netral: 25 } },
  { id: 4, date: "15 Jun", emotions: { senang: 45, marah: 10, sedih: 15, netral: 30 } },
  { id: 5, date: "20 Jun", emotions: { senang: 40, marah: 12, sedih: 18, netral: 30 } },
  { id: 6, date: "25 Jun", emotions: { senang: 50, marah: 8, sedih: 14, netral: 28 } },
  { id: 7, date: "30 Jun", emotions: { senang: 55, marah: 10, sedih: 16, netral: 19 } },
];

const mockByMonth = [
  { id: 1, month: "Januari", emotions: { senang: 40, marah: 18, sedih: 22, netral: 20 } },
  { id: 2, month: "Februari", emotions: { senang: 35, marah: 20, sedih: 25, netral: 20 } },
  { id: 3, month: "Maret", emotions: { senang: 50, marah: 12, sedih: 18, netral: 20 } },
  { id: 4, month: "April", emotions: { senang: 45, marah: 15, sedih: 20, netral: 20 } },
  { id: 5, month: "Mei", emotions: { senang: 42, marah: 13, sedih: 19, netral: 26 } },
  { id: 6, month: "Juni", emotions: { senang: 48, marah: 14, sedih: 18, netral: 20 } },
  { id: 7, month: "Juli", emotions: { senang: 52, marah: 11, sedih: 17, netral: 20 } },
  { id: 8, month: "Agustus", emotions: { senang: 47, marah: 13, sedih: 19, netral: 21 } },
  { id: 9, month: "September", emotions: { senang: 44, marah: 15, sedih: 20, netral: 21 } },
  { id: 10, month: "Oktober", emotions: { senang: 49, marah: 12, sedih: 18, netral: 21 } },
  { id: 11, month: "November", emotions: { senang: 43, marah: 16, sedih: 21, netral: 20 } },
  { id: 12, month: "Desember", emotions: { senang: 51, marah: 10, sedih: 17, netral: 22 } },
];

const mockByYear = [
  { id: 1, year: "2023", emotions: { senang: 38, marah: 20, sedih: 24, netral: 18 } },
  { id: 2, year: "2024", emotions: { senang: 42, marah: 17, sedih: 21, netral: 20 } },
  { id: 3, year: "2025", emotions: { senang: 48, marah: 14, sedih: 18, netral: 20 } },
  { id: 4, year: "2026", emotions: { senang: 45, marah: 15, sedih: 20, netral: 20 } },
];

function SelectField({ label, value, onChange, options }: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: { value: string; label: string }[];
}) {
  return (
    <div className="flex-1">
      <label className="block text-[#123458]/40 mb-1.5" style={{ fontSize: "11px", letterSpacing: "0.06em" }}>
        {label.toUpperCase()}
      </label>
      <div className="relative">
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full bg-white border border-[#123458]/10 rounded-xl px-4 py-3 text-[#123458] appearance-none pr-9 transition-colors hover:border-[#4A90E2]/40 focus:outline-none focus:border-[#4A90E2]"
          style={{ fontSize: "14px", boxShadow: "0 1px 3px rgba(18,52,88,0.05)" }}
        >
          {options.map((o) => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </select>
        <ChevronDown className="w-3.5 h-3.5 text-[#123458]/30 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
      </div>
    </div>
  );
}

function EmotionBar({ emotions }: { emotions: { senang: number; marah: number; sedih: number; netral: number } }) {
  return (
    <div className="flex gap-[2px] h-1.5 rounded-full overflow-hidden bg-[#123458]/5">
      <div className="bg-[#4A90E2] rounded-full" style={{ width: `${emotions.senang}%` }} />
      <div className="bg-[#FF7A59] rounded-full" style={{ width: `${emotions.marah}%` }} />
      <div className="bg-[#123458] rounded-full" style={{ width: `${emotions.sedih}%` }} />
      <div className="bg-[#B0B8C1] rounded-full" style={{ width: `${emotions.netral}%` }} />
    </div>
  );
}

function CustomTooltip({ active, payload, label }: { active?: boolean; payload?: { name: string; value: number; color: string }[]; label?: string }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white border border-[#123458]/10 rounded-xl p-3 shadow-sm" style={{ fontSize: "12px" }}>
      <p className="text-[#123458]/50 mb-2">{label}</p>
      {payload.map((entry) => (
        <div key={entry.name} className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full" style={{ backgroundColor: entry.color }} />
          <span className="text-[#123458]/60 capitalize">{entry.name}</span>
          <span className="text-[#123458] ml-auto pl-3" style={{ fontWeight: 600 }}>{entry.value}%</span>
        </div>
      ))}
    </div>
  );
}

export function History() {
  const navigate = useNavigate();
  const [jenisRekap, setJenisRekap] = useState<TimeFilter>("Per Jam");
  const [selectedDateHour, setSelectedDateHour] = useState("2026-06-08");
  const [selectedMonthDay, setSelectedMonthDay] = useState("Juni");
  const [selectedYearDay, setSelectedYearDay] = useState("2026");
  const [selectedYearMonth, setSelectedYearMonth] = useState("2026");
  const [selectedYearRangeStart, setSelectedYearRangeStart] = useState("2023");
  const [selectedYearRangeEnd, setSelectedYearRangeEnd] = useState("2026");

  const chartData = useMemo(() => {
    if (jenisRekap === "Per Jam") {
      return mockByHour.map((item, i) => ({
        id: `jam-${selectedDateHour}-${i}`,
        name: item.time,
        senang: item.emotions.senang,
        marah: item.emotions.marah,
        sedih: item.emotions.sedih,
      }));
    }
    if (jenisRekap === "Harian") {
      const prefix = `${selectedMonthDay}-${selectedYearDay}`;
      return [
        { id: `${prefix}-1`, name: "1", senang: 35, marah: 15, sedih: 20 },
        { id: `${prefix}-5`, name: "5", senang: 20, marah: 30, sedih: 25 },
        { id: `${prefix}-10`, name: "10", senang: 60, marah: 5, sedih: 10 },
        { id: `${prefix}-15`, name: "15", senang: 45, marah: 10, sedih: 15 },
        { id: `${prefix}-20`, name: "20", senang: 40, marah: 12, sedih: 18 },
        { id: `${prefix}-25`, name: "25", senang: 50, marah: 8, sedih: 14 },
        { id: `${prefix}-30`, name: "30", senang: 55, marah: 10, sedih: 16 },
      ];
    }
    if (jenisRekap === "Bulanan") {
      return mockByMonth.map((item, i) => ({
        id: `${selectedYearMonth}-bulan-${i}`,
        name: item.month.slice(0, 3),
        senang: item.emotions.senang,
        marah: item.emotions.marah,
        sedih: item.emotions.sedih,
      }));
    }
    const start = parseInt(selectedYearRangeStart);
    const end = parseInt(selectedYearRangeEnd);
    return mockByYear
      .filter((y) => parseInt(y.year) >= start && parseInt(y.year) <= end)
      .map((y) => ({
        id: `tahun-${y.year}`,
        name: y.year,
        senang: y.emotions.senang,
        marah: y.emotions.marah,
        sedih: y.emotions.sedih,
      }));
  }, [jenisRekap, selectedDateHour, selectedMonthDay, selectedYearDay, selectedYearMonth, selectedYearRangeStart, selectedYearRangeEnd]);

  const historyData = useMemo(() => {
    if (jenisRekap === "Per Jam") return mockByHour;
    if (jenisRekap === "Harian") return mockByDay;
    if (jenisRekap === "Bulanan") return mockByMonth;
    const start = parseInt(selectedYearRangeStart);
    const end = parseInt(selectedYearRangeEnd);
    return mockByYear.filter((y) => parseInt(y.year) >= start && parseInt(y.year) <= end);
  }, [jenisRekap, selectedYearRangeStart, selectedYearRangeEnd]);

  const averageEmotions = useMemo(() => {
    const data = historyData as { emotions: { senang: number; marah: number; sedih: number; netral: number } }[];
    const total = data.reduce(
      (acc, item) => ({
        senang: acc.senang + item.emotions.senang,
        marah: acc.marah + item.emotions.marah,
        sedih: acc.sedih + item.emotions.sedih,
        netral: acc.netral + item.emotions.netral,
      }),
      { senang: 0, marah: 0, sedih: 0, netral: 0 }
    );
    const count = data.length;
    return {
      senang: Math.round(total.senang / count),
      marah: Math.round(total.marah / count),
      sedih: Math.round(total.sedih / count),
      netral: Math.round(total.netral / count),
    };
  }, [historyData]);

  const downloadCSV = () => {
    let csvContent = "";
    let filename = "";
    if (jenisRekap === "Per Jam") {
      filename = `Rekap_Per_Jam_${selectedDateHour}.csv`;
      csvContent = "Waktu,Durasi,Senang (%),Marah (%),Sedih (%),Netral (%)\n";
      mockByHour.forEach((item) => {
        csvContent += `${item.time},${item.duration},${item.emotions.senang},${item.emotions.marah},${item.emotions.sedih},${item.emotions.netral}\n`;
      });
    } else if (jenisRekap === "Harian") {
      filename = `Rekap_Harian_${selectedMonthDay}_${selectedYearDay}.csv`;
      csvContent = "Tanggal,Senang (%),Marah (%),Sedih (%),Netral (%)\n";
      mockByDay.forEach((item) => {
        csvContent += `${item.date},${item.emotions.senang},${item.emotions.marah},${item.emotions.sedih},${item.emotions.netral}\n`;
      });
    } else if (jenisRekap === "Bulanan") {
      filename = `Rekap_Bulanan_${selectedYearMonth}.csv`;
      csvContent = "Bulan,Senang (%),Marah (%),Sedih (%),Netral (%)\n";
      mockByMonth.forEach((item) => {
        csvContent += `${item.month},${item.emotions.senang},${item.emotions.marah},${item.emotions.sedih},${item.emotions.netral}\n`;
      });
    } else {
      filename = `Rekap_Tahunan_${selectedYearRangeStart}-${selectedYearRangeEnd}.csv`;
      csvContent = "Tahun,Senang (%),Marah (%),Sedih (%),Netral (%)\n";
      (historyData as typeof mockByYear).forEach((item) => {
        csvContent += `${item.year},${item.emotions.senang},${item.emotions.marah},${item.emotions.sedih},${item.emotions.netral}\n`;
      });
    }
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.setAttribute("download", filename);
    link.style.visibility = "hidden";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const itemLabel = (item: Record<string, unknown>) => {
    if ("time" in item) return item.time as string;
    if ("date" in item) return item.date as string;
    if ("month" in item) return item.month as string;
    if ("year" in item) return `Tahun ${item.year}`;
    return "";
  };

  const itemSub = (item: Record<string, unknown>) => {
    if ("duration" in item) return `Durasi: ${item.duration}`;
    return null;
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAFA]">
      {/* Header */}
      <div className="bg-white border-b border-[#123458]/6 px-5 pt-14 pb-5 flex items-center gap-3">
        <button
          onClick={() => navigate("/home")}
          className="w-9 h-9 flex items-center justify-center rounded-xl hover:bg-[#123458]/5 transition-colors active:scale-95"
        >
          <ArrowLeft className="w-4.5 h-4.5 text-[#123458]" />
        </button>
        <h2 className="text-[#123458]">Riwayat</h2>
      </div>

      <div className="flex-1 px-6 py-6 flex flex-col gap-5 pb-10">

        {/* Filter tabs */}
        <div className="bg-white rounded-2xl p-1.5 flex gap-1 border border-[#123458]/8"
          style={{ boxShadow: "0 1px 4px rgba(18,52,88,0.06)" }}
        >
          {FILTER_TABS.map((tab) => (
            <button
              key={tab}
              onClick={() => setJenisRekap(tab)}
              className="flex-1 py-2.5 rounded-xl transition-all active:scale-95"
              style={{
                fontSize: "13px",
                fontWeight: jenisRekap === tab ? 600 : 400,
                backgroundColor: jenisRekap === tab ? "#123458" : "transparent",
                color: jenisRekap === tab ? "white" : "#12345860",
              }}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Secondary filters */}
        {jenisRekap === "Per Jam" && (
          <div>
            <label className="block text-[#123458]/40 mb-1.5" style={{ fontSize: "11px", letterSpacing: "0.06em" }}>PILIH TANGGAL</label>
            <input
              type="date"
              value={selectedDateHour}
              onChange={(e) => setSelectedDateHour(e.target.value)}
              className="w-full bg-white border border-[#123458]/10 rounded-xl px-4 py-3 text-[#123458] focus:outline-none focus:border-[#4A90E2] transition-colors"
              style={{ fontSize: "14px", boxShadow: "0 1px 3px rgba(18,52,88,0.05)" }}
            />
          </div>
        )}

        {jenisRekap === "Harian" && (
          <div className="flex gap-3">
            <SelectField
              label="Bulan"
              value={selectedMonthDay}
              onChange={setSelectedMonthDay}
              options={months.map((m) => ({ value: m, label: m }))}
            />
            <SelectField
              label="Tahun"
              value={selectedYearDay}
              onChange={setSelectedYearDay}
              options={years.map((y) => ({ value: y, label: y }))}
            />
          </div>
        )}

        {jenisRekap === "Bulanan" && (
          <SelectField
            label="Tahun"
            value={selectedYearMonth}
            onChange={setSelectedYearMonth}
            options={years.map((y) => ({ value: y, label: y }))}
          />
        )}

        {jenisRekap === "Tahunan" && (
          <div className="flex gap-3">
            <SelectField
              label="Dari Tahun"
              value={selectedYearRangeStart}
              onChange={setSelectedYearRangeStart}
              options={years.map((y) => ({ value: y, label: y }))}
            />
            <SelectField
              label="Sampai Tahun"
              value={selectedYearRangeEnd}
              onChange={setSelectedYearRangeEnd}
              options={years.map((y) => ({ value: y, label: y }))}
            />
          </div>
        )}

        {/* Average emotions card */}
        <div className="bg-white rounded-2xl p-5 border border-[#123458]/8"
          style={{ boxShadow: "0 1px 4px rgba(18,52,88,0.06)" }}
        >
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-[#123458]/40 mb-0.5" style={{ fontSize: "11px", letterSpacing: "0.06em" }}>RATA-RATA EMOSI</p>
              <p className="text-[#123458]" style={{ fontSize: "14px", fontWeight: 500 }}>
                {jenisRekap === "Per Jam" ? "Hari ini" :
                  jenisRekap === "Harian" ? `${selectedMonthDay} ${selectedYearDay}` :
                    jenisRekap === "Bulanan" ? selectedYearMonth :
                      `${selectedYearRangeStart}–${selectedYearRangeEnd}`}
              </p>
            </div>
            <button
              onClick={downloadCSV}
              className="flex items-center gap-1.5 px-3 py-2 border border-[#123458]/10 rounded-xl text-[#123458] hover:bg-[#123458]/5 transition-colors active:scale-95"
              style={{ fontSize: "12px", boxShadow: "0 1px 3px rgba(18,52,88,0.05)" }}
            >
              <Download className="w-3.5 h-3.5" />
              Unduh CSV
            </button>
          </div>

          <EmotionBar emotions={averageEmotions} />

          <div className="grid grid-cols-4 gap-2 mt-4">
            {EMOTIONS.map(({ key, label, color, emoji }) => (
              <div key={key} className="text-center">
                <div
                  className="w-8 h-8 rounded-xl flex items-center justify-center mx-auto mb-1.5"
                  style={{ backgroundColor: color + "18" }}
                >
                  <span style={{ fontSize: "14px" }}>{emoji}</span>
                </div>
                <p style={{ color, fontSize: "14px", fontWeight: 600 }}>
                  {averageEmotions[key as keyof typeof averageEmotions]}%
                </p>
                <p className="text-[#123458]/40" style={{ fontSize: "10px" }}>{label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Chart */}
        <div className="bg-white rounded-2xl p-5 border border-[#123458]/8"
          style={{ boxShadow: "0 1px 4px rgba(18,52,88,0.06)" }}
        >
          <p className="text-[#123458]/40 mb-4" style={{ fontSize: "11px", letterSpacing: "0.06em" }}>
            TREN {jenisRekap.toUpperCase()}
          </p>
          <ResponsiveContainer width="100%" height={180}>
            <LineChart data={chartData} margin={{ top: 4, right: 4, bottom: 0, left: -24 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#12345808" vertical={false} />
              <XAxis
                dataKey="name"
                tick={{ fill: "#123458", opacity: 0.4, fontSize: 11 }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tick={{ fill: "#123458", opacity: 0.4, fontSize: 11 }}
                axisLine={false}
                tickLine={false}
                domain={[0, 100]}
              />
              <Tooltip content={<CustomTooltip />} />
              <Line type="monotone" dataKey="senang" stroke="#4A90E2" strokeWidth={2} dot={false} activeDot={{ r: 3, fill: "#4A90E2" }} isAnimationActive={false} />
              <Line type="monotone" dataKey="marah" stroke="#FF7A59" strokeWidth={2} dot={false} activeDot={{ r: 3, fill: "#FF7A59" }} isAnimationActive={false} />
              <Line type="monotone" dataKey="sedih" stroke="#123458" strokeWidth={2} dot={false} activeDot={{ r: 3, fill: "#123458" }} isAnimationActive={false} />
            </LineChart>
          </ResponsiveContainer>
          <div className="flex gap-4 justify-center mt-3">
            {EMOTIONS.slice(0, 3).map(({ label, color }) => (
              <div key={label} className="flex items-center gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: color }} />
                <span className="text-[#123458]/50" style={{ fontSize: "11px" }}>{label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* History list */}
        <div>
          <p className="text-[#123458]/40 mb-3 px-1" style={{ fontSize: "11px", letterSpacing: "0.06em" }}>
            {jenisRekap === "Per Jam" ? "SESI HARI INI" :
              jenisRekap === "Harian" ? "RIWAYAT HARIAN" :
                jenisRekap === "Bulanan" ? "RIWAYAT BULANAN" :
                  "RIWAYAT TAHUNAN"}
          </p>
          <div className="flex flex-col gap-2.5">
            {(historyData as Record<string, unknown>[]).map((item) => {
              const emotions = item.emotions as { senang: number; marah: number; sedih: number; netral: number };
              const dominantEmotion = EMOTIONS.find(
                (e) => emotions[e.key as keyof typeof emotions] === Math.max(...EMOTIONS.map((em) => emotions[em.key as keyof typeof emotions]))
              ) || EMOTIONS[3];
              return (
                <div
                  key={item.id as string}
                  className="bg-white rounded-2xl p-4 border border-[#123458]/8 flex items-center gap-4"
                  style={{ boxShadow: "0 1px 4px rgba(18,52,88,0.04)" }}
                >
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ backgroundColor: dominantEmotion.color + "18" }}
                  >
                    <span style={{ fontSize: "18px" }}>{dominantEmotion.emoji}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[#123458]" style={{ fontSize: "14px", fontWeight: 500 }}>
                      {itemLabel(item)}
                    </p>
                    {itemSub(item) && (
                      <p className="text-[#123458]/40" style={{ fontSize: "12px" }}>{itemSub(item)}</p>
                    )}
                    <div className="mt-2">
                      <EmotionBar emotions={emotions} />
                    </div>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <p style={{ color: dominantEmotion.color, fontSize: "13px", fontWeight: 600 }}>
                      {emotions[dominantEmotion.key as keyof typeof emotions]}%
                    </p>
                    <p className="text-[#123458]/30" style={{ fontSize: "10px" }}>{dominantEmotion.label}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
