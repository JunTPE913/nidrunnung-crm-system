import React, { useState } from 'react';
import { Tag, BookOpen, Instagram, Heart, PenTool, Loader2 } from 'lucide-react';
import { AnalysisType, OrderProfile } from '../types';
import { formatRunnerData, PROMPTS } from '../constants';
import { generateCRMResponse } from '../services/geminiService';

interface AnalysisPanelProps {
  runner: OrderProfile;
  onResult: (type: AnalysisType, content: string) => void;
  isLoading: boolean;
  setIsLoading: (loading: boolean) => void;
}

const ActionButton: React.FC<{
  icon: React.ReactNode;
  label: string;
  subLabel: string;
  onClick: () => void;
  colorClass: string;
  disabled: boolean;
}> = ({ icon, label, subLabel, onClick, colorClass, disabled }) => (
  <button
    onClick={onClick}
    disabled={disabled}
    className={`group relative overflow-hidden rounded-xl p-4 border border-slate-200 hover:border-slate-300 transition-all duration-300 text-left w-full bg-white hover:bg-slate-50 shadow-sm ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
  >
    <div className={`absolute top-0 left-0 w-1 h-full ${colorClass} opacity-0 group-hover:opacity-100 transition-opacity`}></div>
    <div className="flex items-start gap-4">
      <div className={`p-3 rounded-lg bg-slate-50 ${colorClass.replace('bg-', 'text-')} group-hover:scale-110 transition-transform duration-300`}>
        {icon}
      </div>
      <div>
        <h3 className="font-semibold text-slate-800">{label}</h3>
        <p className="text-xs text-slate-500 mt-1">{subLabel}</p>
      </div>
    </div>
  </button>
);

const AnalysisPanel: React.FC<AnalysisPanelProps> = ({ runner, onResult, isLoading, setIsLoading }) => {
  const [messageContext, setMessageContext] = useState<string>('收貨後');

  const handleAction = async (type: AnalysisType, promptTemplate: string | ((ctx: string) => string)) => {
    if (!runner.customerName) {
      alert("請至少輸入客戶姓名。");
      return;
    }

    setIsLoading(true);
    const contextData = formatRunnerData(runner);
    
    // Resolve prompt if it's a function (for message context)
    const finalPrompt = typeof promptTemplate === 'function' 
      ? promptTemplate(messageContext) 
      : promptTemplate;

    try {
      const result = await generateCRMResponse(finalPrompt, contextData);
      onResult(type, result);
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
          <span className="w-2 h-6 bg-[#1040D3] rounded-sm"></span>
          AI 分析指令
        </h2>
        {isLoading && (
          <div className="flex items-center gap-2 text-[#1040D3] text-sm animate-pulse">
            <Loader2 className="animate-spin" size={16} />
            <span>AI 思考中...</span>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 gap-4">
        <ActionButton 
          icon={<Tag size={20} />}
          label="產生客戶標籤"
          subLabel="識別身分、行為互動與關係層級。"
          colorClass="bg-blue-600"
          onClick={() => handleAction(AnalysisType.TAGS, PROMPTS.TAGS)}
          disabled={isLoading}
        />

        <ActionButton 
          icon={<BookOpen size={20} />}
          label="評估故事潛力"
          subLabel="判斷是否適合成為品牌故事主角。"
          colorClass="bg-purple-600"
          onClick={() => handleAction(AnalysisType.STORY_POTENTIAL, PROMPTS.STORY_POTENTIAL)}
          disabled={isLoading}
        />

        <ActionButton 
          icon={<Instagram size={20} />}
          label="社群內容建議"
          subLabel="規劃 IG 貼文、Reels 拍攝方向與文案。"
          colorClass="bg-pink-600"
          onClick={() => handleAction(AnalysisType.CONTENT_DIRECTION, PROMPTS.CONTENT_DIRECTION)}
          disabled={isLoading}
        />

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm space-y-3">
          <div className="flex items-center justify-between mb-2">
             <label className="text-xs font-semibold text-slate-500 uppercase">選擇訊息情境</label>
          </div>
          <select 
            value={messageContext}
            onChange={(e) => setMessageContext(e.target.value)}
            className="w-full bg-slate-50 border border-slate-300 rounded-lg p-2 text-sm text-slate-700 focus:outline-none focus:border-[#1040D3] focus:ring-1 focus:ring-[#1040D3]"
          >
            <option value="收貨後">收到商品後 (收貨關懷)</option>
            <option value="跑團後">參加跑團後 (建立連結)</option>
            <option value="久未互動">許久未互動喚醒</option>
            <option value="活動後">參加活動後</option>
            <option value="訂單製作中">訂單製作中 (安撫等待)</option>
          </select>
          <ActionButton 
            icon={<Heart size={20} />}
            label="撰寫關懷訊息"
            subLabel="真誠、像朋友般、非推銷的問候。"
            colorClass="bg-rose-600"
            onClick={() => handleAction(AnalysisType.CARE_MESSAGE, PROMPTS.CARE_MESSAGE)}
            disabled={isLoading}
          />
        </div>

        <ActionButton 
          icon={<PenTool size={20} />}
          label="撰寫品牌故事"
          subLabel="將資料轉化為關於自由與跑步的敘事。"
          colorClass="bg-emerald-600"
          onClick={() => handleAction(AnalysisType.BRAND_STORY, PROMPTS.BRAND_STORY)}
          disabled={isLoading}
        />
      </div>
    </div>
  );
};

export default AnalysisPanel;
