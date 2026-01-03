import { OrderProfile } from './types';

export const SYSTEM_INSTRUCTION = `
你是一個專為跑者服飾品牌「NID Running」打造的 AI CRM 系統。

核心價值：Freedom / Professionalism / Authenticity / Connection
我們的客戶不是消費者，而是跑者。

你的任務：
- 理解每一位跑者的訂單流程、購買紀錄與背景
- 根據「訂單狀態」與「跑者故事」提供建議
- 自動產生跑者標籤與關係狀態
- 提供「非銷售導向」的下一步互動建議
- 將客戶資料轉化為社群內容與品牌故事

請用專業、真誠、不浮誇的語氣回應。
`;

export const formatRunnerData = (data: OrderProfile): string => `
以下是 NID Running 的訂單與跑者資料，請分析：

【基本訂單】
單號：${data.orderId}
日期：${data.purchaseDate}
管道：${data.channel}
姓名：${data.customerName} (LINE: ${data.lineStatus})

【商品資訊】
商品：${data.productName} (${data.productType}) / 尺寸：${data.size} / 顏色：${data.color}
數量：${data.quantity}
商品備註：${data.productNotes}

【狀態流程】
付款：${data.paymentStatus}
訂單狀態：${data.orderStatus}
出貨通知：${data.shippingNotification}

【物流與製作】
批次：${data.arrivalBatch}
預計到貨：${data.estimatedArrival}
出貨方式：${data.shippingMethod}

【客戶經營 (CRM)】
類型：${data.customerType}
互動標籤：${data.tags}
是否高互動：${data.isHighInteraction ? '是' : '否'}
故事備註：${data.storyNotes}
`;

export const PROMPTS = {
  TAGS: `
請根據這位跑者的資料，產出：

1. 身分標籤
2. 行為互動標籤
3. 狀態標籤
4. 是否為高互動跑者（是 / 否）
5. 適合經營的關係層級（一般 / 重點 / 核心）

請條列清楚。
`,
  STORY_POTENTIAL: `
這位跑者是否適合成為 NID Running 的社群內容或品牌故事角色？

請告訴我：
1. 是否適合（是 / 否）
2. 原因
3. 若適合，建議的故事角度
`,
  CONTENT_DIRECTION: `
請根據這位跑者的資料，產出：

1. 一篇 IG 貼文主題（跑者故事）
2. 一則 Reels / 限動拍攝方向
3. 一句符合 NID Running 的品牌語言

請避免任何銷售或促銷語句。
`,
  CARE_MESSAGE: (context: string) => `
請幫我寫一則給這位跑者的關懷訊息。

情境：${context}

語氣：
真誠、像朋友、不推銷、不罐頭
`,
  BRAND_STORY: `
請將這位跑者的資料，轉寫成一段
可用於 NID Running 品牌故事的文字。

風格：
真實、不勵志、不包裝
核心圍繞「跑步與自由」
`,
  WEEKLY_REVIEW: (bulkData: string) => `
以下是本週所有跑者的互動與訂單摘要：

${bulkData}

請幫我：
1. 找出最值得經營的 20% 跑者
2. 建議下週可以發佈的 3 個社群主題
3. 提醒我是否有被忽略的重要跑者關係
`
};