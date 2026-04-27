export interface Word {
  id: number
  word: string
  phonetic: string
  meaning: string
  example: string
  exampleCn: string
  tags: Array<'日常' | '旅游' | 'AI科技' | '工作'>
  difficulty: 1 | 2 | 3
}

export const words: Word[] = [
  // 日常词汇
  { id: 1, word: 'resilient', phonetic: '/rɪˈzɪliənt/', meaning: '有韧性的，能迅速恢复的', example: 'She is remarkably resilient in the face of adversity.', exampleCn: '面对逆境，她表现得极为坚韧。', tags: ['日常', '工作'], difficulty: 2 },
  { id: 2, word: 'articulate', phonetic: '/ɑːrˈtɪkjʊlət/', meaning: '表达清晰的；善于表达', example: 'He gave an articulate presentation to the board.', exampleCn: '他向董事会做了一次表达清晰的陈述。', tags: ['工作', '日常'], difficulty: 2 },
  { id: 3, word: 'procrastinate', phonetic: '/prəˈkræstɪneɪt/', meaning: '拖延，推迟', example: "Don't procrastinate — start the project today.", exampleCn: '别拖延了——今天就开始这个项目。', tags: ['日常'], difficulty: 2 },
  { id: 4, word: 'collaborate', phonetic: '/kəˈlæbəreɪt/', meaning: '合作，协作', example: 'The two teams collaborated on the research paper.', exampleCn: '两个团队合作完成了这篇研究论文。', tags: ['工作', '日常'], difficulty: 1 },
  { id: 5, word: 'ambitious', phonetic: '/æmˈbɪʃəs/', meaning: '有雄心的，野心勃勃的', example: 'She has ambitious plans for expanding the company.', exampleCn: '她对公司扩张有雄心勃勃的计划。', tags: ['工作', '日常'], difficulty: 1 },
  { id: 6, word: 'overwhelm', phonetic: '/ˌoʊvərˈwelm/', meaning: '使不知所措；压倒', example: "Don't let the workload overwhelm you.", exampleCn: '别让工作量压垮你。', tags: ['日常', '工作'], difficulty: 2 },
  { id: 7, word: 'sustainable', phonetic: '/səˈsteɪnəbl/', meaning: '可持续的', example: 'We need to adopt more sustainable practices.', exampleCn: '我们需要采用更可持续的做法。', tags: ['日常'], difficulty: 2 },
  { id: 8, word: 'pragmatic', phonetic: '/præɡˈmætɪk/', meaning: '务实的，实用主义的', example: 'Take a pragmatic approach to solving the problem.', exampleCn: '用务实的方法来解决这个问题。', tags: ['工作', '日常'], difficulty: 3 },
  { id: 9, word: 'accountability', phonetic: '/əˌkaʊntəˈbɪlɪti/', meaning: '责任制，问责', example: 'Accountability is crucial in a high-performing team.', exampleCn: '在高效团队中，问责制至关重要。', tags: ['工作'], difficulty: 2 },
  { id: 10, word: 'delegate', phonetic: '/ˈdelɪɡeɪt/', meaning: '委托，授权；代表', example: 'A good manager knows how to delegate effectively.', exampleCn: '优秀的管理者知道如何有效地授权。', tags: ['工作'], difficulty: 2 },

  // 工作场景
  { id: 11, word: 'milestone', phonetic: '/ˈmaɪlstəʊn/', meaning: '里程碑，重要阶段', example: 'Shipping the MVP is a major milestone for the team.', exampleCn: '发布 MVP 是团队的一个重要里程碑。', tags: ['工作'], difficulty: 1 },
  { id: 12, word: 'bandwidth', phonetic: '/ˈbændwɪdθ/', meaning: '带宽；（比喻）精力/时间容量', example: "I don't have the bandwidth to take on more tasks.", exampleCn: '我没有精力再承担更多任务了。', tags: ['工作'], difficulty: 2 },
  { id: 13, word: 'leverage', phonetic: '/ˈliːvərɪdʒ/', meaning: '利用；杠杆作用', example: 'We should leverage our existing user base.', exampleCn: '我们应该充分利用现有的用户基础。', tags: ['工作'], difficulty: 2 },
  { id: 14, word: 'iterate', phonetic: '/ˈɪtəreɪt/', meaning: '迭代，反复修改', example: 'We iterate quickly based on user feedback.', exampleCn: '我们根据用户反馈快速迭代。', tags: ['工作', 'AI科技'], difficulty: 2 },
  { id: 15, word: 'scalable', phonetic: '/ˈskeɪləbl/', meaning: '可扩展的，可伸缩的', example: 'We need a scalable architecture from day one.', exampleCn: '我们从第一天起就需要可扩展的架构。', tags: ['工作', 'AI科技'], difficulty: 2 },
  { id: 16, word: 'stakeholder', phonetic: '/ˈsteɪkhəʊldər/', meaning: '利益相关者', example: 'We need to align with all stakeholders before launch.', exampleCn: '发布前我们需要与所有利益相关者保持一致。', tags: ['工作'], difficulty: 2 },
  { id: 17, word: 'deliverable', phonetic: '/dɪˈlɪvərəbl/', meaning: '可交付成果', example: 'What are the key deliverables for Q2?', exampleCn: '第二季度的关键交付成果是什么？', tags: ['工作'], difficulty: 2 },
  { id: 18, word: 'proactive', phonetic: '/prəʊˈæktɪv/', meaning: '积极主动的，先发制人的', example: 'Be proactive in identifying potential issues.', exampleCn: '主动识别潜在问题。', tags: ['工作', '日常'], difficulty: 2 },
  { id: 19, word: 'synergy', phonetic: '/ˈsɪnədʒi/', meaning: '协同效应', example: 'The merger created unexpected synergies between the teams.', exampleCn: '这次合并在团队之间产生了意想不到的协同效应。', tags: ['工作'], difficulty: 3 },
  { id: 20, word: 'prioritize', phonetic: '/praɪˈɒrɪtaɪz/', meaning: '优先考虑，按重要性排列', example: 'Learn to prioritize tasks by impact, not urgency.', exampleCn: '学会按影响力而非紧迫性来排列任务优先级。', tags: ['工作', '日常'], difficulty: 1 },

  // 旅游词汇
  { id: 21, word: 'itinerary', phonetic: '/aɪˈtɪnəreri/', meaning: '旅行计划，行程表', example: 'Can you send me the detailed itinerary for the trip?', exampleCn: '你能把旅行的详细行程表发给我吗？', tags: ['旅游'], difficulty: 2 },
  { id: 22, word: 'layover', phonetic: '/ˈleɪoʊvər/', meaning: '中途停留，转机等候', example: "We have a 3-hour layover in Tokyo.", exampleCn: '我们在东京有3小时的中转等候时间。', tags: ['旅游'], difficulty: 2 },
  { id: 23, word: 'boarding pass', phonetic: '/ˈbɔːrdɪŋ pæs/', meaning: '登机牌', example: 'Please have your boarding pass ready before boarding.', exampleCn: '登机前请准备好您的登机牌。', tags: ['旅游'], difficulty: 1 },
  { id: 24, word: 'turbulence', phonetic: '/ˈtɜːrbjʊləns/', meaning: '气流颠簸；动荡', example: 'Please fasten your seatbelt — we are experiencing turbulence.', exampleCn: '请系好安全带——我们正在经历气流颠簸。', tags: ['旅游'], difficulty: 2 },
  { id: 25, word: 'amenity', phonetic: '/əˈmiːnɪti/', meaning: '便利设施', example: 'The hotel offers excellent amenities including a pool and gym.', exampleCn: '这家酒店提供出色的便利设施，包括游泳池和健身房。', tags: ['旅游'], difficulty: 2 },
  { id: 26, word: 'concierge', phonetic: '/ˈkɒnsɪerʒ/', meaning: '礼宾部；门房服务员', example: 'Ask the concierge for restaurant recommendations.', exampleCn: '向礼宾部询问餐厅推荐。', tags: ['旅游'], difficulty: 2 },
  { id: 27, word: 'complimentary', phonetic: '/ˌkɒmplɪˈmentri/', meaning: '免费赠送的；赞美的', example: 'Breakfast is complimentary for all guests.', exampleCn: '早餐对所有住客免费提供。', tags: ['旅游'], difficulty: 2 },
  { id: 28, word: 'reservation', phonetic: '/ˌrezəˈveɪʃn/', meaning: '预订，预约', example: "I'd like to make a reservation for two for tonight.", exampleCn: '我想预订今晚两人的位置。', tags: ['旅游', '日常'], difficulty: 1 },
  { id: 29, word: 'currency exchange', phonetic: '/ˈkɜːrənsi ɪksˈtʃeɪndʒ/', meaning: '货币兑换', example: "Where's the nearest currency exchange counter?", exampleCn: '最近的货币兑换柜台在哪里？', tags: ['旅游'], difficulty: 1 },
  { id: 30, word: 'customs declaration', phonetic: '/ˈkʌstəmz ˌdekləˈreɪʃn/', meaning: '海关申报', example: 'You need to fill out a customs declaration form.', exampleCn: '您需要填写海关申报表。', tags: ['旅游'], difficulty: 2 },

  // AI科技词汇
  { id: 31, word: 'algorithm', phonetic: '/ˈælɡərɪðəm/', meaning: '算法', example: 'The recommendation algorithm learns from user behavior.', exampleCn: '推荐算法从用户行为中学习。', tags: ['AI科技'], difficulty: 2 },
  { id: 32, word: 'neural network', phonetic: '/ˈnjʊərəl ˈnetwɜːrk/', meaning: '神经网络', example: 'Deep neural networks power modern image recognition.', exampleCn: '深度神经网络驱动现代图像识别技术。', tags: ['AI科技'], difficulty: 2 },
  { id: 33, word: 'dataset', phonetic: '/ˈdeɪtəset/', meaning: '数据集', example: 'Training on a diverse dataset improves model robustness.', exampleCn: '在多样化数据集上训练可提升模型的鲁棒性。', tags: ['AI科技'], difficulty: 1 },
  { id: 34, word: 'parameter', phonetic: '/pəˈræmɪtər/', meaning: '参数', example: 'This model has 70 billion parameters.', exampleCn: '这个模型有700亿个参数。', tags: ['AI科技'], difficulty: 2 },
  { id: 35, word: 'latency', phonetic: '/ˈleɪtənsi/', meaning: '延迟，响应时间', example: 'Low latency is critical for real-time AI applications.', exampleCn: '对于实时 AI 应用来说，低延迟至关重要。', tags: ['AI科技'], difficulty: 2 },
  { id: 36, word: 'inference', phonetic: '/ˈɪnfərəns/', meaning: '推理，模型推断', example: 'Inference speed depends heavily on hardware acceleration.', exampleCn: '推理速度在很大程度上取决于硬件加速。', tags: ['AI科技'], difficulty: 2 },
  { id: 37, word: 'embedding', phonetic: '/ɪmˈbedɪŋ/', meaning: '嵌入，向量表示', example: 'Word embeddings capture semantic relationships between words.', exampleCn: '词嵌入捕捉单词之间的语义关系。', tags: ['AI科技'], difficulty: 3 },
  { id: 38, word: 'token', phonetic: '/ˈtoʊkən/', meaning: '令牌（文本单元）', example: 'This model supports a context window of 128k tokens.', exampleCn: '这个模型支持128k个令牌的上下文窗口。', tags: ['AI科技'], difficulty: 2 },
  { id: 39, word: 'hallucination', phonetic: '/həˌluːsɪˈneɪʃn/', meaning: '幻觉（AI生成虚假信息）', example: 'The model tends to hallucinate when asked about recent events.', exampleCn: '当被问及近期事件时，该模型容易产生幻觉。', tags: ['AI科技'], difficulty: 3 },
  { id: 40, word: 'fine-tuning', phonetic: '/faɪn ˈtjuːnɪŋ/', meaning: '微调（在预训练基础上训练）', example: 'Fine-tuning on domain-specific data improves accuracy.', exampleCn: '在领域特定数据上进行微调可提高准确性。', tags: ['AI科技'], difficulty: 2 },

  // 更多日常词汇
  { id: 41, word: 'spontaneous', phonetic: '/spɒnˈteɪniəs/', meaning: '自发的，自然的', example: "Let's do something spontaneous this weekend.", exampleCn: '这个周末让我们做点随性的事情吧。', tags: ['日常'], difficulty: 2 },
  { id: 42, word: 'grateful', phonetic: '/ˈɡreɪtfl/', meaning: '感激的，感谢的', example: 'I am deeply grateful for your support.', exampleCn: '我对您的支持深表感激。', tags: ['日常'], difficulty: 1 },
  { id: 43, word: 'perspective', phonetic: '/pərˈspektɪv/', meaning: '视角，观点', example: "It's important to see things from different perspectives.", exampleCn: '从不同角度看问题很重要。', tags: ['日常', '工作'], difficulty: 2 },
  { id: 44, word: 'introspect', phonetic: '/ˌɪntrəˈspekt/', meaning: '自省，内省', example: 'Take time to introspect on your goals and values.', exampleCn: '花时间内省自己的目标和价值观。', tags: ['日常'], difficulty: 3 },
  { id: 45, word: 'consistent', phonetic: '/kənˈsɪstənt/', meaning: '一致的，持续的', example: 'Consistent effort leads to long-term results.', exampleCn: '持续的努力带来长期成果。', tags: ['日常', '工作'], difficulty: 1 },
  { id: 46, word: 'adaptable', phonetic: '/əˈdæptəbl/', meaning: '适应能力强的', example: 'In a fast-changing world, being adaptable is key.', exampleCn: '在瞬息万变的世界中，适应能力是关键。', tags: ['日常', '工作'], difficulty: 2 },
  { id: 47, word: 'mindful', phonetic: '/ˈmaɪndfəl/', meaning: '专注的，正念的', example: 'Try to be mindful of how you spend your time.', exampleCn: '试着注意你如何使用时间。', tags: ['日常'], difficulty: 1 },
  { id: 48, word: 'eloquent', phonetic: '/ˈeləkwənt/', meaning: '雄辩的，有说服力的', example: 'Her eloquent speech moved the entire audience.', exampleCn: '她雄辩的演讲打动了全场观众。', tags: ['日常', '工作'], difficulty: 3 },
  { id: 49, word: 'nuance', phonetic: '/ˈnjuːɑːns/', meaning: '细微差别，微妙之处', example: "There's a nuance here that many people miss.", exampleCn: '这里有个细微差别，很多人都忽视了。', tags: ['日常'], difficulty: 3 },
  { id: 50, word: 'diligent', phonetic: '/ˈdɪlɪdʒənt/', meaning: '勤勉的，刻苦的', example: 'She is a diligent student who never misses a deadline.', exampleCn: '她是个勤奋的学生，从不错过截止日期。', tags: ['日常', '工作'], difficulty: 2 },

  // 旅游补充
  { id: 51, word: 'overwhelmed', phonetic: '/ˌoʊvərˈwelmd/', meaning: '被淹没的，应接不暇的', example: "I was overwhelmed by the beauty of the landscape.", exampleCn: '我被眼前的美景震撼了。', tags: ['旅游', '日常'], difficulty: 1 },
  { id: 52, word: 'sightseeing', phonetic: '/ˈsaɪtsiːɪŋ/', meaning: '观光，游览名胜', example: "We spent the morning sightseeing in the old town.", exampleCn: '我们在旧城区观光度过了上午。', tags: ['旅游'], difficulty: 1 },
  { id: 53, word: 'souvenir', phonetic: '/ˌsuːvəˈnɪr/', meaning: '纪念品', example: "I picked up a few souvenirs at the local market.", exampleCn: '我在当地市场买了几件纪念品。', tags: ['旅游'], difficulty: 1 },
  { id: 54, word: 'transit visa', phonetic: '/ˈtrænsɪt ˈviːzə/', meaning: '过境签证', example: "Do I need a transit visa for a layover in Germany?", exampleCn: '在德国中转时需要过境签证吗？', tags: ['旅游'], difficulty: 2 },
  { id: 55, word: 'jet lag', phonetic: '/ˈdʒet læɡ/', meaning: '时差反应', example: "I'm still recovering from jet lag after the long flight.", exampleCn: '长途飞行后我仍在恢复时差反应。', tags: ['旅游'], difficulty: 1 },

  // AI科技补充
  { id: 56, word: 'prompt engineering', phonetic: '/prɒmpt ˌendʒɪˈnɪərɪŋ/', meaning: '提示词工程', example: 'Good prompt engineering can dramatically improve output quality.', exampleCn: '好的提示词工程可以显著提升输出质量。', tags: ['AI科技'], difficulty: 2 },
  { id: 57, word: 'multimodal', phonetic: '/ˌmʌltiˈmoʊdl/', meaning: '多模态的（处理多种类型数据）', example: 'Multimodal models can understand both text and images.', exampleCn: '多模态模型能够理解文本和图像。', tags: ['AI科技'], difficulty: 3 },
  { id: 58, word: 'RAG', phonetic: '/ræɡ/', meaning: '检索增强生成', example: 'RAG combines retrieval and generation for more factual answers.', exampleCn: 'RAG 结合检索与生成，提供更准确的答案。', tags: ['AI科技'], difficulty: 3 },
  { id: 59, word: 'context window', phonetic: '/ˈkɒntekst ˈwɪndəʊ/', meaning: '上下文窗口（模型一次能处理的文本量）', example: 'A larger context window allows the model to consider more text.', exampleCn: '更大的上下文窗口让模型能处理更多文本。', tags: ['AI科技'], difficulty: 2 },
  { id: 60, word: 'temperature', phonetic: '/ˈtemprɪtʃər/', meaning: '温度（控制AI输出随机性的参数）', example: 'Set temperature to 0 for deterministic outputs.', exampleCn: '将温度设为0可获得确定性输出。', tags: ['AI科技'], difficulty: 2 },

  // 工作补充
  { id: 61, word: 'alignment', phonetic: '/əˈlaɪnmənt/', meaning: '一致性，对齐', example: 'Team alignment is critical before starting a new project.', exampleCn: '开始新项目之前，团队的一致性至关重要。', tags: ['工作', 'AI科技'], difficulty: 2 },
  { id: 62, word: 'turnover', phonetic: '/ˈtɜːrnˌoʊvər/', meaning: '人员流动率；营业额', example: 'High turnover is a sign of poor company culture.', exampleCn: '高人员流动率是公司文化不佳的信号。', tags: ['工作'], difficulty: 2 },
  { id: 63, word: 'onboarding', phonetic: '/ˈɒnˌbɔːrdɪŋ/', meaning: '入职培训；用户引导', example: 'A smooth onboarding experience increases user retention.', exampleCn: '顺畅的引导体验可提升用户留存率。', tags: ['工作'], difficulty: 2 },
  { id: 64, word: 'feedback loop', phonetic: '/ˈfiːdbæk luːp/', meaning: '反馈循环', example: 'A tight feedback loop accelerates product iteration.', exampleCn: '紧密的反馈循环加速产品迭代。', tags: ['工作', 'AI科技'], difficulty: 2 },
  { id: 65, word: 'bottleneck', phonetic: '/ˈbɒtlnek/', meaning: '瓶颈', example: 'The database query is the main bottleneck in our system.', exampleCn: '数据库查询是系统的主要瓶颈。', tags: ['工作', 'AI科技'], difficulty: 2 },

  // 日常补充
  { id: 66, word: 'resilience', phonetic: '/rɪˈzɪliəns/', meaning: '韧性，恢复能力', example: 'Building resilience is a lifelong practice.', exampleCn: '建立韧性是一项终身实践。', tags: ['日常'], difficulty: 2 },
  { id: 67, word: 'empathy', phonetic: '/ˈempəθi/', meaning: '共情，同理心', example: 'Empathy is the foundation of meaningful relationships.', exampleCn: '共情是有意义关系的基础。', tags: ['日常'], difficulty: 2 },
  { id: 68, word: 'curate', phonetic: '/kjʊˈreɪt/', meaning: '精选，策划', example: 'She curates a weekly newsletter of tech insights.', exampleCn: '她策划了一份每周科技洞察通讯。', tags: ['日常', '工作'], difficulty: 2 },
  { id: 69, word: 'benchmark', phonetic: '/ˈbentʃmɑːrk/', meaning: '基准，标杆', example: 'This performance benchmark is the industry standard.', exampleCn: '这个性能基准是行业标准。', tags: ['工作', 'AI科技'], difficulty: 2 },
  { id: 70, word: 'paradigm', phonetic: '/ˈpærədaɪm/', meaning: '范式，典范', example: 'LLMs represent a new paradigm in software development.', exampleCn: '大语言模型代表了软件开发的新范式。', tags: ['AI科技', '工作'], difficulty: 3 },

  // 更多旅游词汇
  { id: 71, word: 'accommodation', phonetic: '/əˌkɒməˈdeɪʃn/', meaning: '住宿，住所', example: 'What accommodation options are available near the beach?', exampleCn: '海滩附近有哪些住宿选择？', tags: ['旅游'], difficulty: 1 },
  { id: 72, word: 'overbooked', phonetic: '/ˌoʊvərˈbʊkt/', meaning: '超额预订的', example: 'The flight is overbooked, so some passengers will be bumped.', exampleCn: '这班航班超额预订，一些乘客将被拒绝登机。', tags: ['旅游'], difficulty: 2 },
  { id: 73, word: 'check-in', phonetic: '/ˈtʃek ɪn/', meaning: '值机，办理入住', example: 'Online check-in opens 24 hours before departure.', exampleCn: '网上值机在出发前24小时开放。', tags: ['旅游'], difficulty: 1 },
  { id: 74, word: 'departure lounge', phonetic: '/dɪˈpɑːrtʃər laʊndʒ/', meaning: '候机厅', example: 'Wait for your flight in the departure lounge.', exampleCn: '在候机厅等候您的航班。', tags: ['旅游'], difficulty: 1 },
  { id: 75, word: 'aisle seat', phonetic: '/aɪl siːt/', meaning: '靠过道座位', example: "I'd prefer an aisle seat for easier movement.", exampleCn: '我希望要靠过道的座位，方便走动。', tags: ['旅游'], difficulty: 1 },

  // AI科技补充
  { id: 76, word: 'quantization', phonetic: '/ˌkwɒntɪˈzeɪʃn/', meaning: '量化（模型压缩技术）', example: 'Quantization reduces model size with minimal accuracy loss.', exampleCn: '量化以最小的精度损失减小模型大小。', tags: ['AI科技'], difficulty: 3 },
  { id: 77, word: 'overfitting', phonetic: '/ˌoʊvərˈfɪtɪŋ/', meaning: '过拟合', example: 'Overfitting occurs when a model memorizes training data.', exampleCn: '当模型记忆训练数据时会发生过拟合。', tags: ['AI科技'], difficulty: 3 },
  { id: 78, word: 'open source', phonetic: '/ˌoʊpən ˈsɔːrs/', meaning: '开源', example: 'Llama is an open source language model from Meta.', exampleCn: 'Llama 是 Meta 的开源语言模型。', tags: ['AI科技'], difficulty: 1 },
  { id: 79, word: 'throughput', phonetic: '/ˈθruːˌpʊt/', meaning: '吞吐量', example: 'High throughput allows serving more users simultaneously.', exampleCn: '高吞吐量允许同时为更多用户提供服务。', tags: ['AI科技'], difficulty: 2 },
  { id: 80, word: 'deployment', phonetic: '/dɪˈplɔɪmənt/', meaning: '部署', example: 'Production deployment requires careful testing and monitoring.', exampleCn: '生产环境部署需要仔细的测试和监控。', tags: ['AI科技', '工作'], difficulty: 2 },

  // 额外词汇
  { id: 81, word: 'acknowledge', phonetic: '/əkˈnɒlɪdʒ/', meaning: '承认，确认，感谢', example: 'Please acknowledge receipt of this email.', exampleCn: '请确认收到这封邮件。', tags: ['工作', '日常'], difficulty: 1 },
  { id: 82, word: 'immerse', phonetic: '/ɪˈmɜːrs/', meaning: '沉浸，使深陷', example: 'Immerse yourself in the language to learn faster.', exampleCn: '让自己沉浸在语言中，学得更快。', tags: ['日常'], difficulty: 2 },
  { id: 83, word: 'navigate', phonetic: '/ˈnævɪɡeɪt/', meaning: '导航，应对，处理', example: 'Learning to navigate cultural differences is essential abroad.', exampleCn: '学会应对文化差异在海外至关重要。', tags: ['旅游', '日常'], difficulty: 1 },
  { id: 84, word: 'bilingual', phonetic: '/ˌbaɪˈlɪŋɡwəl/', meaning: '双语的', example: 'Being bilingual opens many professional doors.', exampleCn: '双语能力能开启许多职业机会。', tags: ['日常'], difficulty: 2 },
  { id: 85, word: 'fluent', phonetic: '/ˈfluːənt/', meaning: '流利的，流畅的', example: 'She is fluent in three languages.', exampleCn: '她能流利地使用三种语言。', tags: ['日常'], difficulty: 1 },
]
