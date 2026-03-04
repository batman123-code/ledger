import { useState } from "react";
import { AnimatePresence } from "motion/react";
import { LandingPage } from "./components/LandingPage";
import { UploadDashboard } from "./components/UploadDashboard";
import { ProcessingState } from "./components/ProcessingState";
import { ResultsDashboard } from "./components/ResultsDashboard";
import { ReportView } from "./components/ReportView";

type Screen = "landing" | "upload" | "processing" | "results" | "report";

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>("landing");

  return (
    <div className="bg-slate-950 min-h-screen text-slate-50 font-sans selection:bg-teal-500/30">
      <AnimatePresence mode="wait">
        {currentScreen === "landing" && (
          <LandingPage key="landing" onStart={() => setCurrentScreen("upload")} />
        )}
        {currentScreen === "upload" && (
          <UploadDashboard key="upload" onUpload={() => setCurrentScreen("processing")} />
        )}
        {currentScreen === "processing" && (
          <ProcessingState key="processing" onComplete={() => setCurrentScreen("results")} />
        )}
        {currentScreen === "results" && (
          <ResultsDashboard key="results" onDownloadReport={() => setCurrentScreen("report")} />
        )}
        {currentScreen === "report" && (
          <ReportView key="report" onBack={() => setCurrentScreen("results")} />
        )}
      </AnimatePresence>
    </div>
  );
}

