import { motion } from "motion/react";
import { FileText, CheckCircle, Download, ArrowLeft } from "lucide-react";

export function ReportView({ onBack }: { onBack: () => void; key?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-6"
    >
      <div className="max-w-xl w-full bg-slate-900 border border-slate-800 rounded-3xl p-8 md:p-12 shadow-2xl relative overflow-hidden text-center">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-teal-400 to-blue-500" />
        
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 20, delay: 0.2 }}
          className="w-20 h-20 bg-teal-500/10 rounded-full flex items-center justify-center mx-auto mb-6 text-teal-400"
        >
          <CheckCircle className="w-10 h-10" />
        </motion.div>

        <h2 className="text-3xl font-semibold text-white tracking-tight mb-4">Report Generated</h2>
        <p className="text-slate-400 mb-8">
          Your compliance-ready PDF report has been successfully created and is ready for download.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={onBack}
            className="w-full sm:w-auto px-6 py-3 rounded-xl font-medium text-slate-300 bg-slate-800 hover:bg-slate-700 transition-colors flex items-center justify-center gap-2"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Dashboard
          </button>
          <button
            onClick={() => alert("Downloading PDF...")}
            className="w-full sm:w-auto bg-white text-slate-950 px-6 py-3 rounded-xl font-medium hover:bg-slate-200 transition-colors flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(255,255,255,0.1)]"
          >
            <Download className="w-5 h-5" />
            Download PDF
          </button>
        </div>
      </div>
    </motion.div>
  );
}
