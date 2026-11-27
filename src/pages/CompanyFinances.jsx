import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowLeft, TrendingUp, PieChart, Wallet } from "lucide-react";
import PageMeta from "@/components/common/PageMeta";

const glass = {
  background: "rgba(255,255,255,0.55)",
  backdropFilter: "blur(16px)",
  WebkitBackdropFilter: "blur(16px)",
};

const VALUATION = 5700000;

const HOLDERS = [
  {
    name: "Ahmetzhan Aldiyar",
    role: "CEO & Co-Founder",
    percent: 89,
    color: "#58CC02",
  },
  {
    name: "Inaan Advani",
    role: "CFO",
    percent: 10,
    color: "#8B5CF6",
  },
  {
    name: "Unallocated",
    role: "Reserved shares",
    percent: 1,
    color: "#9CA3AF",
  },
];

const formatGBP = (n) =>
  "£" + n.toLocaleString("en-GB", { maximumFractionDigits: 0 });

export default function CompanyFinances() {
  return (
    <div
      className="min-h-screen text-gray-800 overflow-x-hidden font-inter"
      style={{
        background: "linear-gradient(135deg, #dce8ee 0%, #e8ddd8 30%, #d8e4dc 60%, #e0dbe8 100%)",
        backgroundAttachment: "fixed",
      }}
    >
      <PageMeta
        title="StockiLearn Company Finances – £5.7M Valuation & Ownership"
        description="StockiLearn is valued at £5.7 million. See the ownership breakdown: Ahmetzhan Aldiyar (CEO) holds 89%, Inaan Advani (CFO) holds 10%."
        path="/company-finances"
      />
      <div className="max-w-3xl mx-auto px-6 py-16">
        <Link to="/" className="inline-flex items-center gap-2 text-sm font-bold text-gray-600 hover:text-gray-900 transition-colors mb-8">
          <ArrowLeft className="w-4 h-4" /> Back to home
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-10"
        >
          <p className="text-xs font-black tracking-widest uppercase text-[#58CC02] mb-2">Company</p>
          <h1 className="text-4xl font-black text-gray-900 leading-tight">Company Finances</h1>
          <p className="text-gray-500 mt-3 max-w-md mx-auto">
            A transparent look at StockiLearn's valuation and who owns it.
          </p>
        </motion.div>

        {/* Valuation */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          style={glass}
          className="rounded-3xl p-8 border border-white/50 mb-6"
        >
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-2xl bg-[#58CC02]/15 flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-[#58CC02]" />
            </div>
            <p className="text-xs font-black tracking-widest uppercase text-gray-500">Company Valuation</p>
          </div>
          <p className="text-5xl font-black text-gray-900 tracking-tight">{formatGBP(VALUATION)}</p>
          <p className="text-sm text-gray-500 mt-2">
            Total value of StockiLearn based on the latest internal valuation.
          </p>
        </motion.div>

        {/* Ownership */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          style={glass}
          className="rounded-3xl p-8 border border-white/50"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-2xl bg-[#8B5CF6]/15 flex items-center justify-center">
              <PieChart className="w-5 h-5 text-[#8B5CF6]" />
            </div>
            <p className="text-xs font-black tracking-widest uppercase text-gray-500">Ownership</p>
          </div>

          {/* Stacked bar */}
          <div className="flex h-4 w-full rounded-full overflow-hidden mb-6">
            {HOLDERS.map((h) => (
              <div
                key={h.name}
                style={{ width: `${h.percent}%`, background: h.color }}
                title={`${h.name} — ${h.percent}%`}
              />
            ))}
          </div>

          <div className="space-y-4">
            {HOLDERS.map((h) => (
              <div key={h.name} className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3 min-w-0">
                  <span className="w-3 h-3 rounded-full shrink-0" style={{ background: h.color }} />
                  <div className="min-w-0">
                    <p className="text-sm font-black text-gray-900 truncate">{h.name}</p>
                    <p className="text-xs text-gray-500">{h.role}</p>
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <p className="text-sm font-black text-gray-900">{h.percent}%</p>
                  <p className="text-xs text-gray-500">{formatGBP((VALUATION * h.percent) / 100)}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Note */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="mt-6 rounded-3xl p-5 border border-white/60 bg-white/40 flex items-start gap-3"
        >
          <Wallet className="w-5 h-5 text-gray-500 shrink-0 mt-0.5" />
          <p className="text-xs text-gray-500 leading-relaxed">
            Figures are shown for informational purposes only and do not constitute an offer to sell securities.
            Share values are calculated proportionally against the total valuation.
          </p>
        </motion.div>
      </div>
    </div>
  );
}