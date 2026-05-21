"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";
import { achievements, certificates } from "@/data";

const AchievementsCertificates = () => {
  const [activeTab, setActiveTab] = useState<"achievements" | "certificates">("achievements");

  return (
    <div className="py-20 w-full" id="achievements">
      {/* Section heading */}
      <div className="flex flex-col items-center justify-center mb-12">
        <h1 className="heading text-center text-4xl font-semibold text-white mb-4">
          Achievements &{" "}
          <span className="text-purple">Certificates</span>
        </h1>
        <p className="text-center text-white/50 text-sm md:text-base max-w-lg mx-auto">
          Milestones earned and skills validated along the journey
        </p>
      </div>

      {/* Tab switcher */}
      <div className="flex items-center justify-center mb-12">
        <div className="flex gap-1 p-1 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm">
          <button
            onClick={() => setActiveTab("achievements")}
            className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
              activeTab === "achievements"
                ? "bg-purple text-white shadow-[0_0_20px_rgba(139,92,246,0.4)]"
                : "text-white/50 hover:text-white"
            }`}
          >
            🏆 Achievements
          </button>
          <button
            onClick={() => setActiveTab("certificates")}
            className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
              activeTab === "certificates"
                ? "bg-purple text-white shadow-[0_0_20px_rgba(139,92,246,0.4)]"
                : "text-white/50 hover:text-white"
            }`}
          >
            📜 Certificates
          </button>
        </div>
      </div>

      {/* Achievements grid */}
      {activeTab === "achievements" && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto px-4"
        >
          {achievements.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className={`relative rounded-2xl border ${item.border} bg-gradient-to-br ${item.color} backdrop-blur-sm p-6 flex flex-col gap-4 hover:scale-[1.02] transition-transform duration-300 group`}
            >
              {/* Glow effect */}
              <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-white/[0.02]" />

              <div className="text-4xl">{item.icon}</div>
              <div>
                <h3 className="text-white font-bold text-base leading-tight mb-1">
                  {item.title}
                </h3>
                <span className="text-xs text-white/40 font-medium">{item.subtitle}</span>
              </div>
              <p className="text-white/60 text-sm leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      )}

      {/* Certificates grid */}
      {activeTab === "certificates" && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto px-4"
        >
          {certificates.map((cert, index) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              className={`relative rounded-2xl border ${cert.border} bg-gradient-to-br ${cert.color} backdrop-blur-sm p-6 flex flex-col gap-3 hover:scale-[1.02] transition-transform duration-300 group overflow-hidden`}
            >
              {/* Decorative corner accent */}
              <div className="absolute top-0 right-0 w-20 h-20 bg-white/[0.03] rounded-bl-full" />

              {/* Top row: icon + badge */}
              <div className="flex items-start justify-between">
                <span className="text-3xl">{cert.icon}</span>
                <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full ${cert.badge}`}>
                  {cert.date}
                </span>
              </div>

              {/* Title */}
              <h3 className="text-white font-bold text-base leading-snug">
                {cert.title}
              </h3>

              {/* Issuer */}
              <div className="flex items-center gap-2 mt-auto">
                <div className="w-1.5 h-1.5 rounded-full bg-purple" />
                <span className="text-white/50 text-xs font-medium">{cert.issuer}</span>
              </div>

              {/* Bottom verified bar */}
              <div className="flex items-center gap-1.5 pt-3 border-t border-white/10">
                <svg className="w-3.5 h-3.5 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span className="text-green-400 text-[10px] font-semibold tracking-wide">VERIFIED</span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      )}
    </div>
  );
};

export default AchievementsCertificates;
