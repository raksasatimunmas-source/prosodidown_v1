import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router";
import { ArrowLeft, Pause, Play, Square, Mic } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

type RecordingState = "idle" | "recording" | "paused";
type Emotion = "senang" | "marah" | "sedih" | "netral";

const EMOTION_CONFIG: Record<Emotion, { label: string; color: string; bg: string; emoji: string }> = {
  senang: { label: "Senang", color: "#4A90E2", bg: "#4A90E215", emoji: "😊" },
  marah: { label: "Marah", color: "#FF7A59", bg: "#FF7A5915", emoji: "😠" },
  sedih: { label: "Sedih", color: "#123458", bg: "#12345815", emoji: "😢" },
  netral: { label: "Netral", color: "#8A9BB0", bg: "#8A9BB015", emoji: "😐" },
};

export function Detection() {
  const navigate = useNavigate();
  const [recordingState, setRecordingState] = useState<RecordingState>("idle");
  const [currentEmotion, setCurrentEmotion] = useState<Emotion>("netral");
  const [duration, setDuration] = useState(0);
  const [waveform, setWaveform] = useState<number[]>(Array(48).fill(4));
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const emotionTimerRef = useRef<NodeJS.Timeout | null>(null);
  const waveformRef = useRef<NodeJS.Timeout | null>(null);

  const allEmotions: Emotion[] = ["senang", "marah", "sedih", "netral"];

  useEffect(() => {
    if (recordingState === "recording") {
      timerRef.current = setInterval(() => {
        setDuration((prev) => prev + 1);
      }, 1000);

      emotionTimerRef.current = setInterval(() => {
        const randomEmotion = allEmotions[Math.floor(Math.random() * allEmotions.length)];
        setCurrentEmotion(randomEmotion);
      }, 10000);

      waveformRef.current = setInterval(() => {
        setWaveform(() =>
          Array.from({ length: 48 }, () => 8 + Math.random() * 88)
        );
      }, 120);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
      if (emotionTimerRef.current) clearInterval(emotionTimerRef.current);
      if (waveformRef.current) clearInterval(waveformRef.current);
      if (recordingState === "paused") {
        setWaveform(Array(48).fill(20));
      } else {
        setWaveform(Array(48).fill(4));
      }
    }

    return () => {
      if (waveformRef.current) clearInterval(waveformRef.current);
    };
  }, [recordingState]);

  const handleStart = () => {
    setRecordingState("recording");
    if (duration === 0) {
      setCurrentEmotion(allEmotions[Math.floor(Math.random() * allEmotions.length)]);
    }
  };

  const handlePause = () => setRecordingState("paused");

  const handleStop = () => {
    setRecordingState("idle");
    setDuration(0);
    setWaveform(Array(48).fill(4));
    setCurrentEmotion("netral");
    navigate("/history");
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  const emotionCfg = EMOTION_CONFIG[currentEmotion];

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
        <h2 className="text-[#123458]">Deteksi Emosi</h2>
      </div>

      <div className="flex-1 flex flex-col px-6 py-6 gap-5">
        {/* Timer */}
        <div className="bg-white rounded-2xl p-5 flex items-center justify-between border border-[#123458]/8"
          style={{ boxShadow: "0 1px 4px rgba(18,52,88,0.06)" }}
        >
          <div>
            <p className="text-[#123458]/40 mb-0.5" style={{ fontSize: "11px", letterSpacing: "0.08em" }}>DURASI REKAMAN</p>
            <p className="text-[#123458]" style={{ fontSize: "28px", fontWeight: 600, fontVariantNumeric: "tabular-nums", letterSpacing: "-0.02em" }}>
              {formatTime(duration)}
            </p>
          </div>
          <div
            className="w-10 h-10 rounded-full flex items-center justify-center"
            style={{
              backgroundColor: recordingState === "recording" ? "#FF7A5920" : "#12345810"
            }}
          >
            {recordingState === "recording" ? (
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 1, repeat: Infinity }}
                className="w-3 h-3 rounded-full bg-[#FF7A59]"
              />
            ) : (
              <Mic className="w-4 h-4 text-[#123458]/30" />
            )}
          </div>
        </div>

        {/* Waveform */}
        <div
          className="bg-white rounded-2xl overflow-hidden border border-[#123458]/8 relative"
          style={{ boxShadow: "0 1px 4px rgba(18,52,88,0.06)", height: "160px" }}
        >
          <div className="absolute inset-0 flex items-end px-3 pb-4 gap-[2px]">
            {waveform.map((height, index) => (
              <motion.div
                key={index}
                className="flex-1 rounded-full"
                style={{
                  backgroundColor: recordingState === "recording"
                    ? emotionCfg.color
                    : "#123458",
                  opacity: recordingState === "recording" ? 0.75 : 0.12,
                  minHeight: "4px",
                }}
                animate={{ height: `${height}%` }}
                transition={{ duration: 0.15, ease: "easeOut" }}
              />
            ))}
          </div>
          {recordingState === "idle" && (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-2">
              <Mic className="w-8 h-8 text-[#123458]/15" />
              <p className="text-[#123458]/25" style={{ fontSize: "13px" }}>Tekan Rekam untuk mulai</p>
            </div>
          )}
        </div>

        {/* Current emotion */}
        <div
          className="bg-white rounded-2xl p-5 border border-[#123458]/8"
          style={{ boxShadow: "0 1px 4px rgba(18,52,88,0.06)" }}
        >
          <p className="text-[#123458]/40 mb-3" style={{ fontSize: "11px", letterSpacing: "0.08em" }}>EMOSI SAAT INI</p>
          <AnimatePresence mode="wait">
            <motion.div
              key={currentEmotion}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.25 }}
              className="flex items-center gap-4"
            >
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0"
                style={{ backgroundColor: emotionCfg.bg }}
              >
                <span style={{ fontSize: "28px" }}>{emotionCfg.emoji}</span>
              </div>
              <div>
                <p style={{ fontSize: "22px", fontWeight: 600, color: emotionCfg.color }}>
                  {emotionCfg.label}
                </p>
                {recordingState === "recording" && (
                  <p className="text-[#123458]/35" style={{ fontSize: "12px" }}>
                    Diperbarui setiap 10 detik
                  </p>
                )}
              </div>
              <div
                className="ml-auto w-2 h-2 rounded-full"
                style={{
                  backgroundColor: recordingState === "recording" ? emotionCfg.color : "#12345820",
                  boxShadow: recordingState === "recording" ? `0 0 8px ${emotionCfg.color}60` : "none"
                }}
              />
            </motion.div>
          </AnimatePresence>
        </div>

        {/* All emotion indicators */}
        <div
          className="bg-white rounded-2xl px-5 py-4 border border-[#123458]/8"
          style={{ boxShadow: "0 1px 4px rgba(18,52,88,0.06)" }}
        >
          <div className="grid grid-cols-4 gap-2">
            {(Object.entries(EMOTION_CONFIG) as [Emotion, typeof EMOTION_CONFIG[Emotion]][]).map(([key, cfg]) => (
              <div
                key={key}
                className="flex flex-col items-center gap-1.5 py-1"
              >
                <div
                  className="w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-300"
                  style={{
                    backgroundColor: currentEmotion === key ? cfg.color : cfg.bg,
                  }}
                >
                  <span style={{ fontSize: "16px", filter: currentEmotion !== key ? "grayscale(0.4)" : "none" }}>
                    {cfg.emoji}
                  </span>
                </div>
                <span
                  style={{
                    fontSize: "10px",
                    color: currentEmotion === key ? cfg.color : "#12345840",
                    fontWeight: currentEmotion === key ? 600 : 400
                  }}
                >
                  {cfg.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Controls */}
        <div className="flex gap-3 mt-auto">
          {recordingState === "idle" && (
            <button
              onClick={handleStart}
              className="flex-1 rounded-2xl py-4 flex items-center justify-center gap-2.5 active:scale-[0.98] transition-all"
              style={{ background: "linear-gradient(135deg, #123458 0%, #1a4a74 100%)", color: "white" }}
            >
              <Mic className="w-4 h-4" />
              <span style={{ fontWeight: 600 }}>Mulai Rekam</span>
            </button>
          )}

          {recordingState === "recording" && (
            <>
              <button
                onClick={handlePause}
                className="flex-1 bg-white border border-[#123458]/10 text-[#123458] rounded-2xl py-4 hover:bg-[#123458]/3 transition-all active:scale-[0.98] flex items-center justify-center gap-2"
                style={{ boxShadow: "0 1px 4px rgba(18,52,88,0.06)" }}
              >
                <Pause className="w-4 h-4" />
                <span>Jeda</span>
              </button>
              <button
                onClick={handleStop}
                className="flex-1 rounded-2xl py-4 flex items-center justify-center gap-2 active:scale-[0.98] transition-all"
                style={{ background: "linear-gradient(135deg, #123458 0%, #1a4a74 100%)", color: "white" }}
              >
                <Square className="w-4 h-4 fill-white stroke-none" />
                <span style={{ fontWeight: 600 }}>Selesai</span>
              </button>
            </>
          )}

          {recordingState === "paused" && (
            <>
              <button
                onClick={handleStart}
                className="flex-1 bg-white border border-[#123458]/10 text-[#123458] rounded-2xl py-4 hover:bg-[#123458]/3 transition-all active:scale-[0.98] flex items-center justify-center gap-2"
                style={{ boxShadow: "0 1px 4px rgba(18,52,88,0.06)" }}
              >
                <Play className="w-4 h-4" />
                <span>Lanjut</span>
              </button>
              <button
                onClick={handleStop}
                className="flex-1 rounded-2xl py-4 flex items-center justify-center gap-2 active:scale-[0.98] transition-all"
                style={{ background: "linear-gradient(135deg, #123458 0%, #1a4a74 100%)", color: "white" }}
              >
                <Square className="w-4 h-4 fill-white stroke-none" />
                <span style={{ fontWeight: 600 }}>Selesai</span>
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
