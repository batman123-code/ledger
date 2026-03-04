import { motion } from "motion/react";
import { UploadCloud, File, CheckCircle2, AlertCircle } from "lucide-react";
import React, { useState, useRef } from "react";

export function UploadDashboard({ onUpload }: { onUpload: (file: File) => void; key?: string }) {
  const [isDragging, setIsDragging] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const droppedFile = e.dataTransfer.files[0];
    validateAndSetFile(droppedFile);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      validateAndSetFile(e.target.files[0]);
    }
  };

  const validateAndSetFile = (selectedFile: File) => {
    if (selectedFile.type !== "text/csv" && !selectedFile.name.endsWith(".csv")) {
      setError("Please upload a valid CSV file.");
      setFile(null);
      return;
    }
    setError(null);
    setFile(selectedFile);
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-6"
    >
      <div className="max-w-2xl w-full bg-slate-900 border border-slate-800 rounded-3xl p-8 md:p-12 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-teal-500 to-blue-600" />
        
        <div className="text-center mb-10">
          <h2 className="text-3xl font-semibold text-white tracking-tight mb-3">Upload General Ledger</h2>
          <p className="text-slate-400">Drag and drop your CSV file to begin the AI audit.</p>
        </div>

        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
          className={`relative border-2 border-dashed rounded-2xl p-12 flex flex-col items-center justify-center cursor-pointer transition-all duration-300 ${
            isDragging
              ? "border-teal-400 bg-teal-400/5 scale-[1.02]"
              : "border-slate-700 hover:border-slate-500 hover:bg-slate-800/50"
          }`}
        >
          <input
            type="file"
            accept=".csv"
            className="hidden"
            ref={fileInputRef}
            onChange={handleFileChange}
          />
          
          <motion.div
            animate={{ y: isDragging ? -5 : 0 }}
            className="w-16 h-16 bg-slate-800 rounded-full flex items-center justify-center mb-4 text-teal-400"
          >
            <UploadCloud className="w-8 h-8" />
          </motion.div>
          
          <p className="text-lg font-medium text-white mb-2">
            {isDragging ? "Drop file here" : "Click or drag file to upload"}
          </p>
          <p className="text-sm text-slate-500">CSV files only, up to 50MB</p>
        </div>

        {error && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-6 flex items-center gap-3 text-red-400 bg-red-400/10 p-4 rounded-xl border border-red-400/20"
          >
            <AlertCircle className="w-5 h-5" />
            <span className="text-sm font-medium">{error}</span>
          </motion.div>
        )}

        {file && !error && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-6 flex items-center justify-between bg-slate-800/50 p-4 rounded-xl border border-slate-700"
          >
            <div className="flex items-center gap-3">
              <File className="w-6 h-6 text-blue-400" />
              <div>
                <p className="text-white font-medium text-sm truncate max-w-[200px] md:max-w-xs">{file.name}</p>
                <p className="text-slate-500 text-xs">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
              </div>
            </div>
            <CheckCircle2 className="w-5 h-5 text-teal-400" />
          </motion.div>
        )}

        <motion.div
          className="mt-10 flex justify-end"
          initial={{ opacity: 0 }}
          animate={{ opacity: file ? 1 : 0.5 }}
        >
          <button
            disabled={!file}
            onClick={() => file && onUpload(file)}
            className="bg-white text-slate-950 px-8 py-3 rounded-xl font-medium transition-all hover:bg-slate-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
          >
            Analyze Data
          </button>
        </motion.div>
      </div>
    </motion.div>
  );
}
