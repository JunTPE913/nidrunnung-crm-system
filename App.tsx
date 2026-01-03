import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import RunnerForm from './components/RunnerForm';
import AnalysisPanel from './components/AnalysisPanel';
import WeeklyReview from './components/WeeklyReview';
import { OrderProfile, AnalysisType, AnalysisResult } from './types';
import ReactMarkdown from 'react-markdown';
import { X, Copy, Check } from 'lucide-react';

const INITIAL_ORDER: OrderProfile = {
  // 1
  orderId: '',
  purchaseDate: new Date().toISOString().split('T')[0],
  channel: '官網',
  customerName: '',
  email: '',
  lineStatus: '未加入',
  phone: '',
  // 2
  productName: '',
  productType: '短袖',
  size: 'M',
  color: '',
  quantity: 1,
  productNotes: '',
  // 3
  paymentStatus: '未付款',
  orderStatus: '已成立',
  systemEmailStatus: '未寄成功信',
  // 4
  arrivalBatch: '',
  estimatedArrival: '',
  actualArrival: '',
  productionNotes: '',
  // 5
  shippingMethod: '宅配',
  shippingDate: '',
  trackingNumber: '',
  preShipChecks: [],
  shippingNotification: '未寄',
  // 6
  customerType: '首次購買',
  tags: '',
  isHighInteraction: false,
  completedAction: '',
  storyNotes: ''
};

function App() {
  const [activeTab, setActiveTab] = useState<'runner' | 'weekly'>('runner');
  const [runner, setRunner] = useState<OrderProfile>(INITIAL_ORDER);
  const [results, setResults] = useState<AnalysisResult[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [copiedId, setCopiedId] = useState<number | null>(null);

  const handleAnalysisResult = (type: AnalysisType, content: string) => {
    const newResult: AnalysisResult = {
      type,
      content,
      timestamp: Date.now()
    };
    setResults(prev => [newResult, ...prev]);
  };

  const clearResult = (timestamp: number) => {
    setResults(prev => prev.filter(r => r.timestamp !== timestamp));
  };

  const copyToClipboard = async (text: string, id: number) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch (err) {
      console.error('Failed to copy', err);
    }
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 flex">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="flex-1 ml-20 md:ml-64 p-4 md:p-6 h-screen overflow-hidden">
        {activeTab === 'runner' ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-full">
            {/* Left Column: Input Form (5 cols) - Increased width for order table */}
            <div className="lg:col-span-5 h-full flex flex-col min-h-0">
               <RunnerForm runner={runner} setRunner={setRunner} />
            </div>

            {/* Middle Column: Actions (3 cols) */}
            <div className="lg:col-span-3 h-full overflow-y-auto min-h-0 bg-white/50 rounded-2xl p-4 border border-slate-200 shadow-sm custom-scrollbar">
               <AnalysisPanel 
                 runner={runner} 
                 onResult={handleAnalysisResult} 
                 isLoading={isLoading}
                 setIsLoading={setIsLoading}
               />
            </div>

            {/* Right Column: Results Stream (4 cols) */}
            <div className="lg:col-span-4 h-full flex flex-col min-h-0 bg-white rounded-2xl border border-slate-200 shadow-xl relative">
               <div className="p-4 border-b border-slate-100 bg-white rounded-t-2xl z-10 flex justify-between items-center sticky top-0">
                  <h3 className="font-bold text-slate-800">分析結果串流</h3>
                  <span className="text-xs text-slate-500">{results.length} 筆結果</span>
               </div>
               
               <div className="overflow-y-auto flex-1 p-4 space-y-4">
                  {results.length === 0 ? (
                    <div className="h-full flex flex-col items-center justify-center text-slate-400 opacity-70">
                       <div className="w-16 h-16 border-2 border-slate-300 rounded-full flex items-center justify-center mb-4 text-2xl font-black italic text-[#1040D3]">N</div>
                       <p className="text-sm font-medium">準備好分析訂單資料。</p>
                       <p className="text-xs mt-2 text-slate-400">Freedom / Authenticity</p>
                    </div>
                  ) : (
                    results.map((res) => (
                      <div key={res.timestamp} className="bg-slate-50 rounded-xl border border-slate-200 p-5 animate-in fade-in slide-in-from-bottom-4 duration-500 shadow-sm">
                        <div className="flex justify-between items-start mb-3 border-b border-slate-200 pb-2">
                          <span className="text-xs font-bold px-2 py-1 rounded bg-[#1040D3]/5 text-[#1040D3] border border-[#1040D3]/10">
                            {res.type.replace('_', ' ')}
                          </span>
                          <div className="flex items-center gap-2">
                            <button 
                                onClick={() => copyToClipboard(res.content, res.timestamp)}
                                className="text-slate-400 hover:text-slate-700 transition-colors p-1"
                                title="複製內容"
                            >
                                {copiedId === res.timestamp ? <Check size={14} className="text-green-500"/> : <Copy size={14} />}
                            </button>
                            <button 
                              onClick={() => clearResult(res.timestamp)}
                              className="text-slate-400 hover:text-red-500 transition-colors p-1"
                              title="移除"
                            >
                              <X size={14} />
                            </button>
                          </div>
                        </div>
                        <div className="prose prose-sm prose-slate max-w-none text-slate-700 leading-relaxed">
                          <ReactMarkdown>{res.content}</ReactMarkdown>
                        </div>
                      </div>
                    ))
                  )}
               </div>
            </div>
          </div>
        ) : (
          <WeeklyReview />
        )}
      </main>
    </div>
  );
}

export default App;