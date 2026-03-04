import { motion } from "motion/react";
import { ArrowRight, ShieldCheck, Activity, FileText } from "lucide-react";

export function LandingPage({ onStart }: { onStart: () => void; key?: string }) {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 flex flex-col items-center justify-center overflow-hidden relative">
      {/* Background Gradients */}
      <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-teal-500/20 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-blue-600/20 blur-[120px] rounded-full pointer-events-none" />

      <div className="z-10 max-w-5xl w-full px-6 flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900/50 border border-slate-800 text-teal-400 text-sm font-medium mb-8"
        >
          <ShieldCheck className="w-4 h-4" />
          <span>Fintech-Grade Audit Intelligence</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
          className="text-5xl md:text-7xl font-semibold tracking-tight text-white mb-6"
        >
          LedgerLens <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-blue-500">AI</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
          className="text-lg md:text-xl text-slate-400 max-w-2xl mb-10"
        >
          An AI-powered audit copilot that instantly detects suspicious transactions, evaluates risk, and generates compliance-ready reports from your General Ledger.
        </motion.p>

        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={onStart}
          className="group relative inline-flex items-center justify-center gap-2 bg-white text-slate-950 px-8 py-4 rounded-xl font-medium text-lg overflow-hidden transition-all hover:shadow-[0_0_40px_rgba(45,212,191,0.3)]"
        >
          <span className="relative z-10 flex items-center gap-2">
            Start Audit <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </span>
          <div className="absolute inset-0 bg-gradient-to-r from-teal-100 to-blue-100 opacity-0 group-hover:opacity-100 transition-opacity" />
        </motion.button>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-4xl"
        >
          {[
            { icon: Activity, title: "Anomaly Detection", desc: "Instantly flag unusual patterns in your GL data." },
            { icon: ShieldCheck, title: "Risk Scoring", desc: "Dynamic risk assessment based on transaction history." },
            { icon: FileText, title: "Audit Reports", desc: "Export compliance-ready PDF summaries in seconds." },
          ].map((feature, i) => (
            <div key={i} className="flex flex-col items-center text-center p-6 rounded-2xl bg-slate-900/30 border border-slate-800/50 backdrop-blur-sm">
              <div className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center mb-4 text-teal-400">
                <feature.icon className="w-6 h-6" />
              </div>
              <h3 className="text-white font-medium mb-2">{feature.title}</h3>
              <p className="text-slate-400 text-sm">{feature.desc}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
