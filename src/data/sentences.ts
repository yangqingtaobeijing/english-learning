export interface Sentence {
  id: number
  english: string
  chinese: string
  scene: string
  tags: string[]
}

export const sentences: Sentence[] = [
  // 工作场景
  { id: 1, english: "Could you walk me through your thought process on this?", chinese: "你能带我了解一下你在这方面的思考过程吗？", scene: "在团队会议中请同事解释方案时", tags: ['工作'] },
  { id: 2, english: "Let me circle back to you on that after I've had a chance to review the details.", chinese: "等我有机会审查详情后，再回来找你讨论这件事。", scene: "当你需要更多时间思考一个问题时", tags: ['工作'] },
  { id: 3, english: "I'd love to get your take on this before we move forward.", chinese: "在我们推进之前，我很想听听你的看法。", scene: "向同事或上司征求意见时", tags: ['工作'] },
  { id: 4, english: "Can we set up a quick sync to align on the priorities for this sprint?", chinese: "我们能否安排一次简短的同步会议，对齐本次迭代的优先级？", scene: "在敏捷开发团队中发起协调会议时", tags: ['工作'] },
  { id: 5, english: "I'll need to push back on that deadline — here's why it's not realistic.", chinese: "我需要拒绝那个截止日期——原因是它不太现实。", scene: "当项目时间线不合理时向管理层提出异议", tags: ['工作'] },
  { id: 6, english: "This is a great opportunity to move the needle on our core metrics.", chinese: "这是推动我们核心指标进步的绝佳机会。", scene: "在产品评审会上强调某个功能的价值时", tags: ['工作'] },
  { id: 7, english: "Let's table that discussion for now and revisit it next week.", chinese: "我们先把那个讨论搁置一下，下周再重新讨论。", scene: "会议中遇到容易拉偏话题的争论时", tags: ['工作'] },
  { id: 8, english: "I appreciate your candid feedback — it's exactly what we need to improve.", chinese: "我很感激您坦率的反馈——这正是我们需要改进的。", scene: "收到批评性反馈后作出积极回应时", tags: ['工作'] },

  // 旅游场景
  { id: 9, english: "Could you recommend a local restaurant that's not too touristy?", chinese: "你能推荐一家不那么旅游化的当地餐厅吗？", scene: "向酒店礼宾员或当地人询问餐厅推荐时", tags: ['旅游'] },
  { id: 10, english: "I'd like to report a lost passport. What's the nearest embassy?", chinese: "我想报告护照丢失。最近的大使馆在哪里？", scene: "在国外遇到紧急情况，护照丢失时", tags: ['旅游'] },
  { id: 11, english: "Is the service charge included, or should I leave a tip separately?", chinese: "服务费已经包含在内了吗，还是我需要另外付小费？", scene: "在国外餐厅结账时询问小费情况", tags: ['旅游'] },
  { id: 12, english: "Could we get a table near the window, please?", chinese: "我们能坐靠窗的座位吗？", scene: "在餐厅要求特定座位时", tags: ['旅游'] },
  { id: 13, english: "I have a severe nut allergy — could you please check the ingredients?", chinese: "我对坚果严重过敏——请帮我确认一下食材好吗？", scene: "在国外餐厅点餐时告知过敏情况", tags: ['旅游'] },
  { id: 14, english: "What's the best way to get to the city center from here?", chinese: "从这里去市中心最好的方式是什么？", scene: "刚到达一个陌生城市，询问交通方式时", tags: ['旅游'] },

  // AI科技场景
  { id: 15, english: "The model's hallucination rate dropped significantly after we added retrieval augmentation.", chinese: "在我们添加检索增强之后，模型的幻觉率显著下降。", scene: "在AI产品评审会上讨论模型改进效果时", tags: ['AI科技'] },
  { id: 16, english: "We need to balance the trade-off between model accuracy and inference latency.", chinese: "我们需要权衡模型准确率和推理延迟之间的取舍。", scene: "在AI系统设计讨论中谈到性能优化时", tags: ['AI科技'] },
  { id: 17, english: "The prompt needs to be more specific to reduce ambiguity in the model's output.", chinese: "提示词需要更具体，以减少模型输出的歧义性。", scene: "在提示词工程讨论中优化AI回复质量时", tags: ['AI科技'] },
  { id: 18, english: "Fine-tuning on domain-specific data can dramatically improve task performance.", chinese: "在领域特定数据上微调可以显著提升任务性能。", scene: "讨论如何针对特定业务场景优化AI模型时", tags: ['AI科技'] },

  // 日常社交
  { id: 19, english: "I'm not great at small talk, but I find our industry fascinating — what's your take on AI's impact?", chinese: "我不太擅长闲聊，但我觉得我们的行业很有意思——你怎么看AI的影响？", scene: "在社交活动中与陌生人破冰时", tags: ['日常'] },
  { id: 20, english: "I've been meaning to reach out — how have you been since we last connected?", chinese: "我一直想联系你——上次见面后你怎么样了？", scene: "重新联系老朋友或老同事时", tags: ['日常'] },
  { id: 21, english: "That's a really interesting perspective — I hadn't thought about it that way.", chinese: "这是个很有趣的观点——我之前没有从这个角度思考过。", scene: "在对话中表示对他人观点的欣赏和好奇时", tags: ['日常'] },
  { id: 22, english: "I could really use your expertise on this — do you have a few minutes?", chinese: "我真的需要你在这方面的专业知识——你有几分钟时间吗？", scene: "向专业人士或熟人寻求帮助时", tags: ['日常', '工作'] },

  // 商务英语
  { id: 23, english: "We're looking for a strategic partner who shares our vision for long-term growth.", chinese: "我们正在寻找一位与我们共享长期增长愿景的战略合作伙伴。", scene: "在商务谈判或合作洽谈中表达合作意向时", tags: ['工作'] },
  { id: 24, english: "Could you elaborate on the ROI projections for this initiative?", chinese: "你能详细说明这个项目的投资回报率预测吗？", scene: "在项目提案评审中要求更多财务数据时", tags: ['工作'] },
  { id: 25, english: "We'll need to do our due diligence before committing to this partnership.", chinese: "在承诺这项合作之前，我们需要进行尽职调查。", scene: "在商务合作前表示需要深入了解对方情况时", tags: ['工作'] },

  // 旅游补充
  { id: 26, english: "I'd like to upgrade to a room with an ocean view, if available.", chinese: "如果有的话，我想升级到有海景的房间。", scene: "在酒店前台办理入住时请求升级房间", tags: ['旅游'] },
  { id: 27, english: "Could you call a taxi for me? I need to get to the airport by 6 AM.", chinese: "你能帮我叫辆出租车吗？我需要早上6点前到机场。", scene: "在酒店请礼宾员安排出行交通时", tags: ['旅游'] },
  { id: 28, english: "The item I purchased seems to be defective. Can I exchange it for another one?", chinese: "我购买的商品似乎有缺陷。我可以换一个吗？", scene: "在国外购物发现商品有问题需要退换时", tags: ['旅游'] },

  // 更多工作场景
  { id: 29, english: "Let's not boil the ocean here — what's the minimum viable approach?", chinese: "我们不要想得太复杂——最简可行的方法是什么？", scene: "在项目规划中避免过度设计、聚焦核心时", tags: ['工作'] },
  { id: 30, english: "I want to make sure we're solving the right problem before we build the solution.", chinese: "在构建解决方案之前，我想确保我们在解决正确的问题。", scene: "在产品需求讨论中强调问题定义的重要性时", tags: ['工作'] },
]
