import { motion, AnimatePresence } from "motion/react";
import { useState, useEffect } from "react";
import { PieChart, Pie, Cell, ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip } from "recharts";
import { AlertTriangle, Download, ChevronDown, ChevronUp, FileText, ShieldAlert, Activity, ListChecks, TrendingUp, Copy, ShieldCheck } from "lucide-react";

const auditData = {
  overall_risk_score: 78,
  financial_risk_score: 65,
  compliance_risk_score: 82,
  fraud_probability_score: 88,
  confidence_score: 94,
  executive_summary: "The Q3 ledger analysis indicates an elevated risk profile, primarily driven by anomalous vendor payments and potential duplicate invoicing. While overall financial health remains stable, immediate review of flagged transactions is recommended to mitigate compliance and fraud risks.",
  auditor_summary: "Analysis of 12,450 transactions reveals 4 high-confidence anomalies. Key findings include a 3-sigma deviation in marketing spend (TXN-8921) and a highly probable duplicate payment pattern for vendor 'Acme Corp' (TXN-8945). Temporal analysis also flagged weekend transactions outside normal business hours. The dataset exhibits characteristics consistent with simulated fraud injection.",
  anomaly_explanations: [
    {
      transaction_id: "TXN-8921",
      date: "2023-10-12",
      account: "Marketing Expense",
      amount: "$45,200.00",
      severity: "High",
      reason: "Transaction amount deviates >3σ from the historical mean for this account category.",
      suggested_action: "Verify vendor contract and cross-reference with approved purchase orders."
    },
    {
      transaction_id: "TXN-8945",
      date: "2023-10-14",
      account: "Consulting Fees",
      amount: "$12,500.00",
      severity: "High",
      reason: "Exact amount match with previous transaction to same vendor within 48 hours.",
      suggested_action: "Confirm if duplicate billing occurred. Contact vendor for clarification."
    },
    {
      transaction_id: "TXN-9012",
      date: "2023-10-18",
      account: "Travel & Ent",
      amount: "$8,900.00",
      severity: "Medium",
      reason: "Transaction timestamp (Saturday 23:45 UTC) falls outside established normal business hours.",
      suggested_action: "Review employee access logs and verify business justification for weekend expense."
    },
    {
      transaction_id: "TXN-9105",
      date: "2023-10-22",
      account: "Office Supplies",
      amount: "$1,200.00",
      severity: "Low",
      reason: "Slight deviation from historical spending patterns for office supplies.",
      suggested_action: "Standard periodic review; no immediate escalation required."
    }
  ],
  duplicate_payment_findings: [
    {
      vendor: "Acme Corp",
      pattern_detected: "Two payments of $12,500.00 within 48 hours.",
      risk_explanation: "High probability of duplicate invoice processing or system error."
    }
  ],
  risk_trend_analysis: "Anomaly spikes observed in mid-October, correlating with end-of-quarter financial closing activities. The period between Oct 12 and Oct 18 contains 75% of all flagged high-risk transactions.",
  investigation_checklist: [
    "Review and verify vendor ID and contract for TXN-8921.",
    "Investigate Acme Corp billing records for potential duplicate payment (TXN-8945).",
    "Audit weekend access logs for the employee associated with TXN-9012.",
    "Conduct a general review of October expense reports for systemic issues."
  ],
  trend_data: [
    { date: "Oct 01", risk: 10 },
    { date: "Oct 05", risk: 15 },
    { date: "Oct 10", risk: 12 },
    { date: "Oct 12", risk: 85 },
    { date: "Oct 15", risk: 90 },
    { date: "Oct 18", risk: 75 },
    { date: "Oct 22", risk: 30 },
    { date: "Oct 25", risk: 20 },
    { date: "Oct 30", risk: 15 },
  ]
};

export function ResultsDashboard({ onDownloadReport }: { onDownloadReport: () => void; key?: string }) {
  const [executiveMode, setExecutiveMode] = useState(false);
  const [expandedRow, setExpandedRow] = useState<string | null>(null);
  const [score, setScore] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      let current = 0;
      const interval = setInterval(() => {
        current += 2;
        if (current >= auditData.overall_risk_score) {
          clearInterval(interval);
          setScore(auditData.overall_risk_score);
        } else {
          setScore(current);
        }
      }, 20);
      return () => clearInterval(interval);
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  const data = [
    { name: "Risk", value: score },
    { name: "Safe", value: 100 - score },
  ];
  const COLORS = ["#f43f5e", "#1e293b"]; // Rose for risk, slate for safe

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="min-h-screen bg-slate-950 p-6 md:p-10 font-sans text-slate-50"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
          <div>
            <h1 className="text-3xl font-semibold tracking-tight text-white mb-2">Audit Results</h1>
            <div className="flex items-center gap-3 text-sm">
              <span className="text-slate-400">Analysis complete. Found 4 anomalies in 12,450 transactions.</span>
              <span className="flex items-center gap-1 text-teal-400 bg-teal-400/10 px-2 py-0.5 rounded-full border border-teal-400/20">
                <ShieldCheck className="w-3.5 h-3.5" />
                AI Confidence: {auditData.confidence_score}%
              </span>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center bg-slate-900 rounded-full p-1 border border-slate-800">
              <button
                onClick={() => setExecutiveMode(false)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  !executiveMode ? "bg-slate-800 text-white shadow-sm" : "text-slate-400 hover:text-white"
                }`}
              >
                Auditor Mode
              </button>
              <button
                onClick={() => setExecutiveMode(true)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  executiveMode ? "bg-slate-800 text-white shadow-sm" : "text-slate-400 hover:text-white"
                }`}
              >
                Executive Mode
              </button>
            </div>
            <button
              onClick={onDownloadReport}
              className="bg-teal-500 hover:bg-teal-400 text-slate-950 px-5 py-2.5 rounded-xl font-medium flex items-center gap-2 transition-colors shadow-[0_0_20px_rgba(45,212,191,0.2)]"
            >
              <Download className="w-4 h-4" />
              Export PDF
            </button>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column: Scores & Summary */}
          <div className="lg:col-span-1 space-y-6">
            {/* Risk Score Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="bg-slate-900 border border-slate-800 rounded-3xl p-6 relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-rose-500 to-orange-500" />
              <h3 className="text-lg font-medium text-slate-300 mb-6 flex items-center gap-2">
                <Activity className="w-5 h-5 text-rose-400" />
                Multi-Dimensional Risk
              </h3>
              
              <div className="flex items-center justify-center mb-6">
                <div className="relative w-32 h-32 flex items-center justify-center">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={data}
                        cx="50%"
                        cy="50%"
                        innerRadius={45}
                        outerRadius={60}
                        startAngle={180}
                        endAngle={0}
                        dataKey="value"
                        stroke="none"
                        cornerRadius={4}
                      >
                        {data.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="absolute inset-0 flex flex-col items-center justify-center mt-6">
                    <span className="text-3xl font-semibold text-white tracking-tighter">{score}</span>
                    <span className="text-[10px] text-slate-400 uppercase tracking-widest mt-0.5">Overall</span>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-xs mb-1.5">
                    <span className="text-slate-400">Financial Risk</span>
                    <span className="text-slate-300 font-medium">{auditData.financial_risk_score}/100</span>
                  </div>
                  <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }} animate={{ width: `${auditData.financial_risk_score}%` }} 
                      transition={{ duration: 1, delay: 0.5 }}
                      className="h-full bg-orange-400 rounded-full" 
                    />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-xs mb-1.5">
                    <span className="text-slate-400">Compliance Risk</span>
                    <span className="text-slate-300 font-medium">{auditData.compliance_risk_score}/100</span>
                  </div>
                  <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }} animate={{ width: `${auditData.compliance_risk_score}%` }} 
                      transition={{ duration: 1, delay: 0.6 }}
                      className="h-full bg-blue-400 rounded-full" 
                    />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-xs mb-1.5">
                    <span className="text-slate-400">Fraud Probability</span>
                    <span className="text-rose-400 font-medium">{auditData.fraud_probability_score}/100</span>
                  </div>
                  <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }} animate={{ width: `${auditData.fraud_probability_score}%` }} 
                      transition={{ duration: 1, delay: 0.7 }}
                      className="h-full bg-rose-500 rounded-full" 
                    />
                  </div>
                </div>
              </div>
            </motion.div>

            {/* AI Summary Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-slate-900 border border-slate-800 rounded-3xl p-6"
            >
              <h3 className="text-lg font-medium text-slate-300 mb-4 flex items-center gap-2">
                <FileText className="w-5 h-5 text-teal-400" />
                AI Audit Summary
              </h3>
              <div className="relative min-h-[140px]">
                <AnimatePresence mode="wait">
                  {executiveMode ? (
                    <motion.div
                      key="exec"
                      initial={{ opacity: 0, filter: "blur(4px)" }}
                      animate={{ opacity: 1, filter: "blur(0px)" }}
                      exit={{ opacity: 0, filter: "blur(4px)" }}
                      transition={{ duration: 0.4 }}
                      className="text-slate-300 leading-relaxed text-sm space-y-3"
                    >
                      <p>{auditData.executive_summary}</p>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="tech"
                      initial={{ opacity: 0, filter: "blur(4px)" }}
                      animate={{ opacity: 1, filter: "blur(0px)" }}
                      exit={{ opacity: 0, filter: "blur(4px)" }}
                      transition={{ duration: 0.4 }}
                      className="text-slate-300 leading-relaxed text-sm font-mono space-y-3"
                    >
                      <p className="text-slate-400">&gt; {auditData.auditor_summary}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>

            {/* Investigation Checklist */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-slate-900 border border-slate-800 rounded-3xl p-6"
            >
              <h3 className="text-lg font-medium text-slate-300 mb-4 flex items-center gap-2">
                <ListChecks className="w-5 h-5 text-blue-400" />
                Investigation Checklist
              </h3>
              <ul className="space-y-3">
                {auditData.investigation_checklist.map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-slate-300">
                    <div className="mt-0.5 w-4 h-4 rounded border border-slate-600 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>

          {/* Right Column: Trend & Transactions */}
          <div className="lg:col-span-2 space-y-6">
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Risk Trend */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
                className="bg-slate-900 border border-slate-800 rounded-3xl p-6"
              >
                <h3 className="text-lg font-medium text-slate-300 mb-2 flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-orange-400" />
                  Risk Trend Analysis
                </h3>
                <p className="text-xs text-slate-400 mb-4">{auditData.risk_trend_analysis}</p>
                <div className="h-32 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={auditData.trend_data}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                      <XAxis dataKey="date" stroke="#64748b" fontSize={10} tickLine={false} axisLine={false} />
                      <YAxis hide />
                      <Tooltip 
                        contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', borderRadius: '8px', fontSize: '12px' }}
                        itemStyle={{ color: '#f43f5e' }}
                      />
                      <Line type="monotone" dataKey="risk" stroke="#f43f5e" strokeWidth={2} dot={{ r: 3, fill: '#f43f5e' }} activeDot={{ r: 5 }} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </motion.div>

              {/* Duplicate Payments */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 }}
                className="bg-slate-900 border border-slate-800 rounded-3xl p-6"
              >
                <h3 className="text-lg font-medium text-slate-300 mb-4 flex items-center gap-2">
                  <Copy className="w-5 h-5 text-purple-400" />
                  Duplicate Payment Detection
                </h3>
                <div className="space-y-4">
                  {auditData.duplicate_payment_findings.map((finding, i) => (
                    <div key={i} className="bg-slate-800/50 rounded-xl p-4 border border-slate-700/50">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-white">{finding.vendor}</span>
                        <span className="text-[10px] uppercase tracking-wider bg-purple-500/10 text-purple-400 px-2 py-0.5 rounded-full border border-purple-500/20">Pattern Match</span>
                      </div>
                      <p className="text-xs text-slate-300 mb-1">{finding.pattern_detected}</p>
                      <p className="text-xs text-slate-500">{finding.risk_explanation}</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>

            {/* Transactions Table */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden"
            >
              <div className="p-6 border-b border-slate-800 flex items-center justify-between">
                <h3 className="text-lg font-medium text-white flex items-center gap-2">
                  <ShieldAlert className="w-5 h-5 text-rose-400" />
                  Suspicious Transactions
                </h3>
                <span className="bg-rose-500/10 text-rose-400 text-xs font-medium px-3 py-1 rounded-full border border-rose-500/20">
                  {auditData.anomaly_explanations.length} Flags
                </span>
              </div>
              
              <div className="divide-y divide-slate-800/50">
                {/* Table Header */}
                <div className="grid grid-cols-12 gap-4 p-4 text-xs font-medium text-slate-500 uppercase tracking-wider bg-slate-900/50">
                  <div className="col-span-2">ID</div>
                  <div className="col-span-3">Date</div>
                  <div className="col-span-3">Account</div>
                  <div className="col-span-2 text-right">Amount</div>
                  <div className="col-span-2 text-right">Risk</div>
                </div>

                {/* Table Body */}
                {auditData.anomaly_explanations.map((txn, idx) => (
                  <motion.div
                    key={txn.transaction_id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 + idx * 0.1 }}
                    className="group"
                  >
                    <div
                      onClick={() => setExpandedRow(expandedRow === txn.transaction_id ? null : txn.transaction_id)}
                      className={`grid grid-cols-12 gap-4 p-4 items-center cursor-pointer transition-colors ${
                        expandedRow === txn.transaction_id ? "bg-slate-800/50" : "hover:bg-slate-800/30"
                      }`}
                    >
                      <div className="col-span-2 font-mono text-sm text-slate-300">{txn.transaction_id}</div>
                      <div className="col-span-3 text-sm text-slate-400">{txn.date}</div>
                      <div className="col-span-3 text-sm text-slate-300">{txn.account}</div>
                      <div className="col-span-2 text-right font-mono text-sm text-white">{txn.amount}</div>
                      <div className="col-span-2 flex justify-end items-center gap-2">
                        <span
                          className={`text-xs font-medium px-2.5 py-1 rounded-full border ${
                            txn.severity === "High"
                              ? "bg-rose-500/10 text-rose-400 border-rose-500/20"
                              : txn.severity === "Medium"
                              ? "bg-orange-500/10 text-orange-400 border-orange-500/20"
                              : "bg-blue-500/10 text-blue-400 border-blue-500/20"
                          }`}
                        >
                          {txn.severity}
                        </span>
                        {expandedRow === txn.transaction_id ? (
                          <ChevronUp className="w-4 h-4 text-slate-500" />
                        ) : (
                          <ChevronDown className="w-4 h-4 text-slate-500" />
                        )}
                      </div>
                    </div>

                    {/* Expandable Details */}
                    <AnimatePresence>
                      {expandedRow === txn.transaction_id && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3, ease: "easeInOut" }}
                          className="overflow-hidden bg-slate-800/20 border-t border-slate-800/50"
                        >
                          <div className="p-6 flex gap-4">
                            <div className="mt-1">
                              <AlertTriangle className={`w-5 h-5 ${txn.severity === "High" ? "text-rose-400" : "text-orange-400"}`} />
                            </div>
                            <div className="flex-1">
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-4">
                                <div>
                                  <h4 className="text-xs font-medium text-slate-500 uppercase tracking-wider mb-1">AI Reasoning</h4>
                                  <p className="text-sm text-slate-300">{txn.reason}</p>
                                </div>
                                <div>
                                  <h4 className="text-xs font-medium text-slate-500 uppercase tracking-wider mb-1">Suggested Action</h4>
                                  <p className="text-sm text-teal-400">{txn.suggested_action}</p>
                                </div>
                              </div>
                              <div className="flex gap-3 pt-2 border-t border-slate-700/50">
                                <button className="text-xs font-medium bg-slate-800 hover:bg-slate-700 text-white px-3 py-1.5 rounded-lg transition-colors border border-slate-700">
                                  Mark as Safe
                                </button>
                                <button className="text-xs font-medium bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 px-3 py-1.5 rounded-lg transition-colors border border-rose-500/20">
                                  Flag for Review
                                </button>
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
