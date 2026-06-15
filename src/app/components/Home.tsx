import { useNavigate } from "react-router";
import { Mic, Clock, ChevronRight, Activity } from "lucide-react";
import { motion } from "motion/react";
import logoImage from "../../imports/FAHMI_PKM_LOGO.png";

export function Home() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAFA]">
      {/* Header */}
      <div className="bg-white px-7 pt-14 pb-7 border-b border-[#123458]/6">
        <motion.div
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-4"
        >
          <img src={logoImage} alt="Prosodi Down" className="w-11 h-11 object-contain" />
          <div>
            <h2 className="text-[#123458] leading-tight">Prosodi Down</h2>
            <p className="text-[#123458]/40" style={{ fontSize: "12px" }}>Deteksi emosi dari suara</p>
          </div>
        </motion.div>
      </div>

      <div className="flex-1 px-6 py-8 flex flex-col gap-4">
        {/* Greeting card */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.08 }}
          className="bg-[#123458] rounded-2xl p-6 text-white relative overflow-hidden"
        >
          <div
            className="absolute -right-8 -top-8 w-36 h-36 rounded-full opacity-10"
            style={{ background: "radial-gradient(circle, #4A90E2 0%, transparent 70%)" }}
          />
          <div
            className="absolute -right-4 bottom-0 w-24 h-24 rounded-full opacity-8"
            style={{ background: "radial-gradient(circle, #FF7A59 0%, transparent 70%)" }}
          />
          <div className="relative">
            <div className="flex items-center gap-2 mb-3">
              <Activity className="w-4 h-4 text-[#4A90E2]" />
              <span className="text-white/50" style={{ fontSize: "12px", letterSpacing: "0.05em" }}>SELAMAT DATANG</span>
            </div>
            <p className="text-white/90 leading-relaxed" style={{ fontSize: "14px" }}>
              Mulai rekam suara Anda untuk mendeteksi emosi secara real-time menggunakan teknologi AI.
            </p>
          </div>
        </motion.div>

        {/* Action buttons */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="flex flex-col gap-3"
        >
          <p className="text-[#123458]/40 px-1" style={{ fontSize: "11px", letterSpacing: "0.08em" }}>MENU UTAMA</p>

          <button
            onClick={() => navigate("/detection")}
            className="bg-white border border-[#123458]/8 rounded-2xl p-5 hover:border-[#4A90E2]/40 hover:shadow-sm transition-all active:scale-[0.985] flex items-center gap-4 group"
            style={{ boxShadow: "0 1px 4px rgba(18,52,88,0.06)" }}
          >
            <div
              className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
              style={{ background: "linear-gradient(135deg, #123458 0%, #1d4f7a 100%)" }}
            >
              <Mic className="w-5 h-5 text-white" />
            </div>
            <div className="text-left flex-1">
              <p className="text-[#123458]" style={{ fontSize: "15px", fontWeight: 600 }}>Mulai Deteksi</p>
              <p className="text-[#123458]/40" style={{ fontSize: "13px" }}>Rekam dan analisis emosi</p>
            </div>
            <ChevronRight className="w-4 h-4 text-[#123458]/20 group-hover:text-[#4A90E2]/60 transition-colors" />
          </button>

          <button
            onClick={() => navigate("/history")}
            className="bg-white border border-[#123458]/8 rounded-2xl p-5 hover:border-[#4A90E2]/40 hover:shadow-sm transition-all active:scale-[0.985] flex items-center gap-4 group"
            style={{ boxShadow: "0 1px 4px rgba(18,52,88,0.06)" }}
          >
            <div
              className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
              style={{ background: "linear-gradient(135deg, #F5F1EA 0%, #e8e3da 100%)" }}
            >
              <Clock className="w-5 h-5 text-[#123458]" />
            </div>
            <div className="text-left flex-1">
              <p className="text-[#123458]" style={{ fontSize: "15px", fontWeight: 600 }}>Riwayat</p>
              <p className="text-[#123458]/40" style={{ fontSize: "13px" }}>Lihat analisis sebelumnya</p>
            </div>
            <ChevronRight className="w-4 h-4 text-[#123458]/20 group-hover:text-[#4A90E2]/60 transition-colors" />
          </button>
        </motion.div>

        {/* Emotion legend */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="bg-white border border-[#123458]/8 rounded-2xl p-5 mt-1"
          style={{ boxShadow: "0 1px 4px rgba(18,52,88,0.06)" }}
        >
          <p className="text-[#123458]/40 mb-4" style={{ fontSize: "11px", letterSpacing: "0.08em" }}>4 EMOSI YANG DIDETEKSI</p>
          <div className="grid grid-cols-4 gap-2">
            {[
              { label: "Senang", color: "#4A90E2", emoji: "😊" },
              { label: "Marah", color: "#FF7A59", emoji: "😠" },
              { label: "Sedih", color: "#123458", emoji: "😢" },
              { label: "Netral", color: "#B0B8C1", emoji: "😐" },
            ].map(({ label, color, emoji }) => (
              <div key={label} className="flex flex-col items-center gap-2">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center"
                  style={{ backgroundColor: color + "18" }}
                >
                  <span style={{ fontSize: "18px" }}>{emoji}</span>
                </div>
                <span className="text-[#123458]/50" style={{ fontSize: "11px" }}>{label}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
