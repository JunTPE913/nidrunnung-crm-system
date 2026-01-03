import React from 'react';
import { OrderProfile } from '../types';
import { ChevronDown, CheckCircle2, AlertCircle, Truck, User, ShoppingBag, FileText, Calendar } from 'lucide-react';

interface RunnerFormProps {
  runner: OrderProfile;
  setRunner: React.Dispatch<React.SetStateAction<OrderProfile>>;
}

// Reusable Section Component
const FormSection: React.FC<{
  title: string;
  icon: React.ReactNode;
  children: React.ReactNode;
  color?: string;
}> = ({ title, icon, children, color = "text-slate-800" }) => (
  <div className="mb-8 border border-slate-200 rounded-xl overflow-hidden bg-white shadow-sm">
    <div className="bg-slate-50 px-4 py-3 border-b border-slate-100 flex items-center gap-2">
      <span className={`${color}`}>{icon}</span>
      <h3 className="font-bold text-slate-800 text-sm uppercase tracking-wide">{title}</h3>
    </div>
    <div className="p-5 grid grid-cols-1 md:grid-cols-2 gap-4">
      {children}
    </div>
  </div>
);

const InputField: React.FC<{
  label: string;
  value: string | number;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => void;
  type?: 'text' | 'number' | 'date' | 'select' | 'textarea';
  options?: string[];
  placeholder?: string;
  fullWidth?: boolean;
}> = ({ label, value, onChange, type = 'text', options = [], placeholder = '', fullWidth = false }) => {
  const baseClasses = "w-full bg-white border border-slate-300 text-slate-900 rounded-lg p-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#1040D3]/20 focus:border-[#1040D3] transition-all placeholder-slate-400";
  
  return (
    <div className={`flex flex-col gap-1.5 ${fullWidth ? 'md:col-span-2' : ''}`}>
      <label className="text-xs font-semibold text-slate-500">{label}</label>
      {type === 'select' ? (
        <div className="relative">
          <select value={value} onChange={onChange} className={`${baseClasses} appearance-none cursor-pointer`}>
             <option value="" disabled>請選擇</option>
            {options.map(opt => <option key={opt} value={opt}>{opt}</option>)}
          </select>
          <ChevronDown className="absolute right-3 top-3 text-slate-400 pointer-events-none" size={14} />
        </div>
      ) : type === 'textarea' ? (
        <textarea 
          value={value} 
          onChange={onChange} 
          className={`${baseClasses} min-h-[80px]`} 
          placeholder={placeholder}
        />
      ) : (
        <input 
          type={type} 
          value={value} 
          onChange={onChange} 
          className={baseClasses} 
          placeholder={placeholder}
        />
      )}
    </div>
  );
};

const CheckboxGroup: React.FC<{
  label: string;
  options: string[];
  selected: string[];
  onChange: (newSelected: string[]) => void;
}> = ({ label, options, selected, onChange }) => {
  const toggle = (opt: string) => {
    if (selected.includes(opt)) {
      onChange(selected.filter(s => s !== opt));
    } else {
      onChange([...selected, opt]);
    }
  };

  return (
    <div className="md:col-span-2 flex flex-col gap-2">
      <label className="text-xs font-semibold text-slate-500">{label}</label>
      <div className="flex flex-wrap gap-2">
        {options.map(opt => (
          <button
            key={opt}
            onClick={() => toggle(opt)}
            className={`px-3 py-1.5 rounded-md text-xs font-medium border transition-all ${
              selected.includes(opt)
                ? 'bg-[#1040D3] text-white border-[#1040D3]'
                : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300'
            }`}
          >
            {selected.includes(opt) && <CheckCircle2 size={12} className="inline mr-1" />}
            {opt}
          </button>
        ))}
      </div>
    </div>
  );
};

const RunnerForm: React.FC<RunnerFormProps> = ({ runner, setRunner }) => {
  const handleChange = (field: keyof OrderProfile) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setRunner(prev => ({ ...prev, [field]: e.target.value }));
  };

  const handleCheckboxChange = (field: keyof OrderProfile) => (newVal: string[]) => {
      setRunner(prev => ({ ...prev, [field]: newVal }));
  };

  return (
    <div className="h-full overflow-y-auto pr-2">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
           訂單管理表
        </h2>
      </div>

      {/* 1. 基本訂單資訊 */}
      <FormSection title="一、基本訂單資訊" icon={<FileText size={16} />}>
        <InputField label="訂單編號" value={runner.orderId} onChange={handleChange('orderId')} placeholder="NID-20251227-001" />
        <InputField label="購買日期" value={runner.purchaseDate} onChange={handleChange('purchaseDate')} type="date" />
        <InputField label="購買管道" value={runner.channel} onChange={handleChange('channel')} type="select" options={['官網', '蝦皮', '跑團', '線下活動', '其他']} />
        <InputField label="客戶姓名" value={runner.customerName} onChange={handleChange('customerName')} />
        <InputField label="Email" value={runner.email} onChange={handleChange('email')} />
        <InputField label="電話" value={runner.phone} onChange={handleChange('phone')} />
        <InputField label="LINE 是否加入" value={runner.lineStatus} onChange={handleChange('lineStatus')} type="select" options={['已加入', '未加入']} />
      </FormSection>

      {/* 2. 商品與尺寸 */}
      <FormSection title="二、商品與尺寸" icon={<ShoppingBag size={16} />} color="text-red-600">
        <InputField label="商品名稱" value={runner.productName} onChange={handleChange('productName')} placeholder="Freedom in Motion 短袖" />
        <InputField label="商品類型" value={runner.productType} onChange={handleChange('productType')} type="select" options={['短袖', '背心', '帽T', '褲子']} />
        <InputField label="尺寸" value={runner.size} onChange={handleChange('size')} type="select" options={['XS', 'S', 'M', 'L', 'XL', '2XL', '3XL', '5XL']} />
        <InputField label="顏色" value={runner.color} onChange={handleChange('color')} />
        <InputField label="數量" value={runner.quantity} onChange={handleChange('quantity')} type="number" />
        <InputField label="備註 (版型/需求)" value={runner.productNotes} onChange={handleChange('productNotes')} fullWidth />
      </FormSection>

      {/* 3. 訂單狀態流程 */}
      <FormSection title="三、訂單狀態流程" icon={<AlertCircle size={16} />} color="text-amber-600">
        <InputField label="付款狀態" value={runner.paymentStatus} onChange={handleChange('paymentStatus')} type="select" options={['已付款', '未付款']} />
        <InputField label="訂單狀態" value={runner.orderStatus} onChange={handleChange('orderStatus')} type="select" options={['已成立', '製作中', '已完成']} />
        <InputField label="系統信狀態" value={runner.systemEmailStatus} onChange={handleChange('systemEmailStatus')} type="select" options={['未寄成功信', '已寄成功信']} />
      </FormSection>

      {/* 4. 製作與到貨 */}
      <FormSection title="四、製作與到貨" icon={<Calendar size={16} />}>
        <InputField label="到貨批次" value={runner.arrivalBatch} onChange={handleChange('arrivalBatch')} placeholder="2026-01 第一批" />
        <InputField label="預計到貨" value={runner.estimatedArrival} onChange={handleChange('estimatedArrival')} placeholder="1 月底" />
        <InputField label="實際到貨日期" value={runner.actualArrival} onChange={handleChange('actualArrival')} type="date" />
        <InputField label="製作備註" value={runner.productionNotes} onChange={handleChange('productionNotes')} fullWidth />
      </FormSection>

      {/* 5. 出貨管理 */}
      <FormSection title="五、出貨管理" icon={<Truck size={16} />}>
        <InputField label="出貨方式" value={runner.shippingMethod} onChange={handleChange('shippingMethod')} type="select" options={['宅配', '面交']} />
        <InputField label="出貨日期" value={runner.shippingDate} onChange={handleChange('shippingDate')} type="date" />
        <InputField label="物流單號" value={runner.trackingNumber} onChange={handleChange('trackingNumber')} fullWidth />
        <CheckboxGroup 
          label="出貨前檢查" 
          options={['尺寸', '顏色', '地址', '包裝']} 
          selected={runner.preShipChecks} 
          onChange={handleCheckboxChange('preShipChecks')} 
        />
        <InputField label="出貨通知" value={runner.shippingNotification} onChange={handleChange('shippingNotification')} type="select" options={['已寄', '未寄']} />
      </FormSection>

      {/* 6. 客戶經營 */}
      <FormSection title="六、客戶經營" icon={<User size={16} />} color="text-[#1040D3]">
        <InputField label="客戶類型" value={runner.customerType} onChange={handleChange('customerType')} type="select" options={['首次購買', '跑團成員', '已回購']} />
        <InputField label="客戶標籤" value={runner.tags} onChange={handleChange('tags')} placeholder="尾牙、教練..." />
        <div className="flex flex-col gap-1.5">
             <label className="text-xs font-semibold text-slate-500">是否高互動</label>
             <select 
                value={runner.isHighInteraction ? 'true' : 'false'}
                onChange={(e) => setRunner(prev => ({...prev, isHighInteraction: e.target.value === 'true'}))}
                className="w-full bg-white border border-slate-300 text-slate-900 rounded-lg p-2.5 text-sm"
             >
                <option value="false">否</option>
                <option value="true">是</option>
             </select>
        </div>
        <InputField label="完成後動作" value={runner.completedAction} onChange={handleChange('completedAction')} />
        <InputField label="故事備註 (跑齡/原因)" value={runner.storyNotes} onChange={handleChange('storyNotes')} type="textarea" fullWidth placeholder="這是未來 6 個月做內容的關鍵素材..." />
      </FormSection>

      <div className="h-8"></div>
    </div>
  );
};

export default RunnerForm;