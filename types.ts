export interface OrderProfile {
  // 1. Basic Order Info
  orderId: string;
  purchaseDate: string;
  channel: string;
  customerName: string;
  email: string;
  lineStatus: '已加入' | '未加入';
  phone: string;

  // 2. Product & Size
  productName: string;
  productType: '短袖' | '背心';
  size: 'XS' | 'S' | 'M' | 'L' | 'XL' | '2XL' | '3XL' | '5XL';
  color: string;
  quantity: number;
  productNotes: string; // Fit/Special requests

  // 3. Order Status Flow
  paymentStatus: '已付款' | '未付款';
  orderStatus: '已成立' | '製作中' | '已完成';
  systemEmailStatus: '未寄成功信' | '已寄成功信';
  
  // 4. Production & Arrival
  arrivalBatch: string; // e.g., 2026-01 Batch 1
  estimatedArrival: string;
  actualArrival: string;
  productionNotes: string;

  // 5. Shipping
  shippingMethod: '宅配' | '面交';
  shippingDate: string;
  trackingNumber: string;
  preShipChecks: string[]; // ['尺寸', '顏色', '地址', '包裝']
  shippingNotification: '已寄' | '未寄';

  // 6. Customer Management (CRM)
  customerType: '首次購買' | '跑團成員' | '已回購';
  tags: string; // e.g., Year-end party, Coach
  isHighInteraction: boolean;
  completedAction: string; // e.g., Sent care letter
  storyNotes: string; // Running age, motivation, interaction history
}

export enum AnalysisType {
  TAGS = 'TAGS',
  STORY_POTENTIAL = 'STORY_POTENTIAL',
  CONTENT_DIRECTION = 'CONTENT_DIRECTION',
  CARE_MESSAGE = 'CARE_MESSAGE',
  BRAND_STORY = 'BRAND_STORY',
  WEEKLY_REVIEW = 'WEEKLY_REVIEW'
}

export interface AnalysisResult {
  type: AnalysisType;
  content: string;
  timestamp: number;
}