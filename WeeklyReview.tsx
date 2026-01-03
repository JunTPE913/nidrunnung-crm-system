import React, { useState } from 'react';
import { BarChart2, Loader2, Clipboard } from 'lucide-react';
import { generateCRMResponse } from '../services/geminiService';
import { PROMPTS } from '../constants';
import ReactMarkdown from 'react-markdown';

const WeeklyReview: React.FC = () => {
  const [bulkData, setBulkData] = useState('');
  const [result, setResult] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleAnalyze = async () => {
    if (!bulkData.trim()) return;
    setIsLoading(true);
    try {
      const response = await generateCRMResponse(PROMPTS.WEEKLY_REVIEW(bulkData));
      setResult(response);
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6 h-full flex flex-col">
      <header className="flex items-center justify-between">
         <div>
            <h1 className="text-3xl font-bold text-slate-800 mb-2">每週 CRM 回顧</h1>
            <p className="text-slate-500">貼上本週所有跑者的互動與訂單摘要，以識別關鍵機會與趨勢。</p>
         </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 flex-1 min-h-0">
        <div className="flex flex-col gap-4 h-full">
            <div className="bg-white p-4 rounded-xl border border-slate-200 flex-1 flex flex-col shadow-sm">
                <label className="text-sm font-semibold text-slate-600 mb-3 flex items-center gap-2">
                    <Clipboard size={16} />
                    原始資料輸入
                </label>
                <textarea
                    value={bulkData}
                    onChange={(e) => setBulkData(e.target.value)}
                    placeholder="請在此貼上週報資料... (例如：姓名、購買品項、筆記)"
                    className="flex-1 w-full bg-slate-50 border border-slate-300 rounded-lg p-4 text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-500/20 resize-none font-mono text-sm placeholder-slate-400"
                />
            </div>
            <button
                onClick={handleAnalyze}
                disabled={isLoading || !bulkData}
                className={`w-full py-4 rounded-xl font-bold text-lg shadow-md flex items-center justify-center gap-3 transition-all ${
                    isLoading || !bulkData
                    ? 'bg-slate-200 text-slate-400 cursor-not-allowed'
                    : 'bg-teal-600 hover:bg-teal-500 text-white hover:scale-[1.02]'
                }`}
            >
                {isLoading ? <Loader2 className="animate-spin" /> : <BarChart2 />}
                分析本週數據
            </button>
        </div>

        <div className="bg-white p-6 rounded-xl border border-slate-200 overflow-y-auto shadow-sm min-h-[400px]">
             <h3 className="text-lg font-semibold text-teal-600 mb-4 sticky top-0 bg-white pb-4 border-b border-slate-100">
                AI 策略洞察
             </h3>
             {result ? (
                 <div className="prose prose-slate max-w-none text-slate-800">
                     <ReactMarkdown>{result}</ReactMarkdown>
                 </div>
             ) : (
                 <div className="h-full flex flex-col items-center justify-center text-slate-400 space-y-4">
                     <BarChart2 size={48} strokeWidth={1} className="opacity-50" />
                     <p>等待數據分析中...</p>
                 </div>
             )}
        </div>
      </div>
    </div>
  );
};

export default WeeklyReview;