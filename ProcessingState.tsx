import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { Search, Database, ShieldAlert, FileCheck } from "lucide-react";

const steps = [
  { icon: Database, text: "Parsing General Ledger data..." },
  { icon: Search, text: "Scanning for anomalies..." },
  { icon: ShieldAlert, text: "Evaluating risk factors..." },
  { icon: FileCheck, text: "Generating audit summary..." },
];

export function ProcessingState({ onComplete }: { onComplete: () => void; key?: string }) {
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentStep((prev) => {
        if (prev < steps.length - 1) return prev + 1;
        clearInterval(timer);
        setTimeout(onComplete, 1000);
        return prev;
      });
    }, 1500);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-6">
      <div className="max-w-md w-full">
        <div className="text-center mb-12">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            className="w-16 h-16 border-4 border-slate-800 border-t-teal-400 rounded-full mx-auto mb-6"
          />
          <h2 className="text-2xl font-semibold text-white tracking-tight mb-2">Analyzing Ledger</h2>
          <p className="text-slate-400">Our AI is processing your transactions.</p>
        </div>

        <div className="space-y-4">
          {steps.map((step, index) => {
            const isActive = index === currentStep;
            const isPast = index < currentStep;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: isPast || isActive ? 1 : 0.3, x: 0 }}
                className={`flex items-center gap-4 p-4 rounded-xl border transition-all duration-500 ${
                  isActive
                    ? "bg-slate-800/80 border-teal-500/50 shadow-[0_0_20px_rgba(45,212,191,0.1)]"
                    : isPast
                    ? "bg-slate-900 border-slate-800"
                    : "bg-slate-900/50 border-transparent"
                }`}
              >
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    isActive
                      ? "bg-teal-500/20 text-teal-400"
                      : isPast
                      ? "bg-slate-800 text-slate-500"
                      : "bg-slate-800/50 text-slate-600"
                  }`}
                >
                  <step.icon className="w-5 h-5" />
                </div>
                <span
                  className={`font-medium ${
                    isActive ? "text-white" : isPast ? "text-slate-400" : "text-slate-600"
                  }`}
                >
                  {step.text}
                </span>
                {isActive && (
                  <motion.div
                    animate={{ opacity: [0, 1, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                    className="ml-auto w-2 h-2 bg-teal-400 rounded-full"
                  />
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
