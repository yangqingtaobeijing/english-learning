export interface TechTerm {
  id: number
  term: string
  partOfSpeech: string
  meaning: string
  scenario: string
  example: string
  category: '大模型' | '提示词工程' | 'AI产品' | '编程开发' | '科技新闻'
}

export const techTerms: TechTerm[] = [
  // 大模型
  { id: 1, term: 'hallucination', partOfSpeech: 'n.', meaning: '幻觉；AI 模型生成虚假或不准确信息的现象', scenario: '描述大语言模型在缺乏知识时凭空捏造事实的问题', example: 'The model tends to hallucinate when asked about recent events.', category: '大模型' },
  { id: 2, term: 'fine-tuning', partOfSpeech: 'n.', meaning: '微调；在预训练模型基础上针对特定任务进行二次训练', scenario: '将通用大模型适配到特定领域或任务时使用', example: 'Fine-tuning on medical data significantly improved diagnostic accuracy.', category: '大模型' },
  { id: 3, term: 'inference', partOfSpeech: 'n.', meaning: '推理；模型部署后运行预测的过程', scenario: '讨论模型在生产环境中执行计算、生成响应的过程', example: 'Inference latency must be kept below 200ms for real-time applications.', category: '大模型' },
  { id: 4, term: 'token', partOfSpeech: 'n.', meaning: '令牌；文本被分割成的最小处理单元', scenario: '计算模型输入输出的成本或讨论上下文长度时使用', example: 'This prompt uses approximately 500 tokens, leaving room for a longer response.', category: '大模型' },
  { id: 5, term: 'embedding', partOfSpeech: 'n.', meaning: '嵌入；将文本转化为高维向量的数学表示', scenario: '语义搜索、相似度计算和向量数据库场景中使用', example: 'We use embeddings to find semantically similar documents in our knowledge base.', category: '大模型' },
  { id: 6, term: 'context window', partOfSpeech: 'n.', meaning: '上下文窗口；模型单次能处理的最大 token 数量', scenario: '评估模型能处理多长的文档或对话历史时使用', example: 'GPT-4o supports a 128k context window, enough for an entire book.', category: '大模型' },
  { id: 7, term: 'temperature', partOfSpeech: 'n.', meaning: '温度；控制模型输出随机性的参数，越高越随机', scenario: '调整 AI 创造力与一致性之间的平衡时使用', example: 'Set temperature to 0 for deterministic outputs in code generation tasks.', category: '大模型' },
  { id: 8, term: 'top-p', partOfSpeech: 'n.', meaning: '核采样参数；控制模型选词的概率范围', scenario: '与 temperature 配合使用来控制输出多样性', example: 'A top-p of 0.9 means the model considers tokens covering 90% of the probability mass.', category: '大模型' },
  { id: 9, term: 'RLHF', partOfSpeech: 'n.', meaning: '基于人类反馈的强化学习；用人类评分训练模型更好地符合期望', scenario: '解释 ChatGPT 等模型如何从有帮助、无害的方向优化的核心技术', example: 'RLHF was instrumental in making GPT-4 significantly safer than its predecessors.', category: '大模型' },
  { id: 10, term: 'SFT', partOfSpeech: 'n.', meaning: '监督微调；使用有标注数据对模型进行监督训练', scenario: 'RLHF 流程的第一个阶段，在预训练模型上建立指令遵循能力', example: 'SFT on high-quality instruction datasets is the foundation of instruction-following models.', category: '大模型' },
  { id: 11, term: 'transformer', partOfSpeech: 'n.', meaning: '变换器；现代大语言模型的基础架构', scenario: '讨论 GPT、BERT 等模型的底层技术架构时使用', example: 'The transformer architecture, introduced in 2017, revolutionized NLP.', category: '大模型' },
  { id: 12, term: 'attention mechanism', partOfSpeech: 'n.', meaning: '注意力机制；让模型关注输入序列不同位置的核心技术', scenario: '解释为什么 transformer 能理解上下文关系时使用', example: 'The self-attention mechanism allows the model to weigh the importance of each word.', category: '大模型' },
  { id: 13, term: 'quantization', partOfSpeech: 'n.', meaning: '量化；将模型权重精度降低以减小模型大小和加速推理', scenario: '在消费级硬件上部署大模型时使用', example: '4-bit quantization allows running a 70B model on a single consumer GPU.', category: '大模型' },
  { id: 14, term: 'distillation', partOfSpeech: 'n.', meaning: '蒸馏；用大模型训练小模型，保留核心能力', scenario: '需要更小、更快模型而不显著损失性能时使用', example: 'DeepSeek-R1 used distillation to transfer reasoning capabilities to smaller models.', category: '大模型' },
  { id: 15, term: 'LLM', partOfSpeech: 'n.', meaning: '大语言模型；在海量文本上预训练的大规模语言模型', scenario: '泛指 GPT-4、Claude、Gemini 等大型语言模型时使用', example: 'Most LLMs today are based on the transformer architecture.', category: '大模型' },
  { id: 16, term: 'GPT', partOfSpeech: 'n.', meaning: '生成式预训练 Transformer；OpenAI 的大语言模型系列', scenario: '提及 ChatGPT 背后的模型架构或 OpenAI 产品时使用', example: 'GPT-4 represents a significant leap in reasoning and coding capabilities.', category: '大模型' },
  { id: 17, term: 'BERT', partOfSpeech: 'n.', meaning: '双向编码器表示 Transformer；谷歌的预训练语言模型', scenario: '讨论理解型任务（分类、问答）的模型选择时使用', example: 'BERT excels at text classification and named entity recognition tasks.', category: '大模型' },
  { id: 18, term: 'AGI', partOfSpeech: 'n.', meaning: '通用人工智能；能执行人类任何智力任务的 AI 系统', scenario: '讨论 AI 长期发展目标或 OpenAI 使命时使用', example: 'OpenAI defines its mission as developing safe and beneficial AGI.', category: '大模型' },
  { id: 19, term: 'alignment', partOfSpeech: 'n.', meaning: '对齐；确保 AI 系统的目标和行为符合人类价值观', scenario: '讨论 AI 安全性和防止有害输出的核心问题时使用', example: 'Alignment research aims to ensure powerful AI systems remain beneficial to humanity.', category: '大模型' },
  { id: 20, term: 'neural network', partOfSpeech: 'n.', meaning: '神经网络；受大脑启发的分层计算结构', scenario: '解释深度学习基本原理时使用', example: 'Deep neural networks with many layers can learn complex representations from data.', category: '大模型' },

  // 提示词工程
  { id: 21, term: 'prompt', partOfSpeech: 'n.', meaning: '提示词；输入给 AI 模型的指令或问题', scenario: '与 AI 交互时描述用户输入的文本内容', example: 'A well-crafted prompt can dramatically improve the quality of AI output.', category: '提示词工程' },
  { id: 22, term: 'chain-of-thought', partOfSpeech: 'n.', meaning: '思维链；让模型逐步推理的提示技术', scenario: '需要模型解决复杂推理问题时，提示它"一步步思考"', example: 'Adding "Let\'s think step by step" triggers chain-of-thought reasoning in most LLMs.', category: '提示词工程' },
  { id: 23, term: 'zero-shot', partOfSpeech: 'adj.', meaning: '零样本；无需示例，直接依靠模型预训练能力完成任务', scenario: '不提供示例直接问模型问题时描述这种推理模式', example: 'Zero-shot classification works surprisingly well with instruction-tuned models.', category: '提示词工程' },
  { id: 24, term: 'few-shot', partOfSpeech: 'adj.', meaning: '少样本；在提示中给出少量示例引导模型输出格式', scenario: '需要模型遵循特定格式或风格时在 prompt 中提供例子', example: 'Few-shot prompting with 3-5 examples can dramatically improve output consistency.', category: '提示词工程' },
  { id: 25, term: 'system prompt', partOfSpeech: 'n.', meaning: '系统提示；设定 AI 角色、行为和边界的初始指令', scenario: '配置 AI 应用时设定模型的角色、规则和行为边界', example: 'The system prompt defines the AI\'s persona and constraints for the entire conversation.', category: '提示词工程' },
  { id: 26, term: 'role-playing', partOfSpeech: 'n.', meaning: '角色扮演；让 AI 扮演特定角色或专家来改善输出', scenario: '通过让 AI 扮演专家角色来提升回答质量', example: 'Ask the model to role-play as a senior software engineer for better code reviews.', category: '提示词工程' },
  { id: 27, term: 'in-context learning', partOfSpeech: 'n.', meaning: '上下文学习；模型通过 prompt 中的示例学习完成新任务', scenario: '解释 LLM 如何在不更新权重的情况下通过示例学习', example: 'In-context learning allows LLMs to adapt to new tasks without any weight updates.', category: '提示词工程' },
  { id: 28, term: 'output format', partOfSpeech: 'n.', meaning: '输出格式；指定 AI 回复的结构，如 JSON、Markdown 等', scenario: '需要结构化输出以便程序处理时在 prompt 中明确格式', example: 'Specify the output format as JSON to make it easy to parse the model\'s response.', category: '提示词工程' },
  { id: 29, term: 'jailbreak', partOfSpeech: 'n.', meaning: '越狱；试图绕过 AI 安全限制的提示技术', scenario: '讨论 AI 安全漏洞和对抗性提示时使用', example: 'Jailbreak attempts often use role-playing scenarios to bypass safety filters.', category: '提示词工程' },
  { id: 30, term: 'structured output', partOfSpeech: 'n.', meaning: '结构化输出；要求模型返回规定格式的响应', scenario: 'AI 应用需要解析模型回复并传入下游系统时使用', example: 'Using structured output with JSON schema ensures reliable data extraction from LLMs.', category: '提示词工程' },

  // AI产品
  { id: 31, term: 'RAG', partOfSpeech: 'n.', meaning: '检索增强生成；将检索到的文档与 LLM 结合以提高准确性', scenario: '构建基于知识库的问答系统，避免模型幻觉时使用', example: 'RAG reduces hallucinations by grounding model responses in retrieved documents.', category: 'AI产品' },
  { id: 32, term: 'agent', partOfSpeech: 'n.', meaning: 'AI 代理；能够规划、使用工具并执行多步骤任务的 AI 系统', scenario: '描述能自主完成复杂任务的 AI 程序，如自动搜索、写代码等', example: 'AI agents can autonomously browse the web, write code, and execute multi-step tasks.', category: 'AI产品' },
  { id: 33, term: 'multimodal', partOfSpeech: 'adj.', meaning: '多模态；能同时处理文本、图像、音频等多种类型数据', scenario: '描述像 GPT-4V 这样能理解图片的 AI 系统时使用', example: 'Multimodal models like GPT-4o can analyze images, audio, and text simultaneously.', category: 'AI产品' },
  { id: 34, term: 'diffusion model', partOfSpeech: 'n.', meaning: '扩散模型；通过逐步去噪生成图像的生成模型', scenario: '解释 Stable Diffusion、DALL-E 等图像生成 AI 的工作原理', example: 'Diffusion models generate images by iteratively denoising from random noise.', category: 'AI产品' },
  { id: 35, term: 'stable diffusion', partOfSpeech: 'n.', meaning: '稳定扩散；开源的高质量图像生成模型', scenario: '使用开源 AI 绘图工具或讨论图像生成 AI 时使用', example: 'Stable Diffusion can run locally on a consumer GPU with 8GB of VRAM.', category: 'AI产品' },
  { id: 36, term: 'generative AI', partOfSpeech: 'n.', meaning: '生成式 AI；能够创建新内容（文字、图像、代码等）的 AI', scenario: '泛指 ChatGPT、Midjourney 等 AI 创作工具时使用', example: 'Generative AI is transforming creative industries from writing to visual arts.', category: 'AI产品' },
  { id: 37, term: 'safety', partOfSpeech: 'n.', meaning: 'AI 安全；确保 AI 系统不产生有害输出或行为', scenario: '讨论 AI 伦理、内容过滤和有害输出防护时使用', example: 'Safety guardrails prevent models from generating harmful or illegal content.', category: 'AI产品' },
  { id: 38, term: 'red teaming', partOfSpeech: 'n.', meaning: '红队测试；主动寻找 AI 系统安全漏洞的方法', scenario: 'AI 公司在发布模型前进行对抗性测试时使用', example: 'Anthropic conducts extensive red teaming before releasing new versions of Claude.', category: 'AI产品' },
  { id: 39, term: 'benchmark', partOfSpeech: 'n.', meaning: '基准测试；用于评估和比较模型性能的标准测试集', scenario: '比较不同 AI 模型能力时，提到 MMLU、HumanEval 等测试', example: 'GPT-4 scored significantly higher than GPT-3.5 on the MMLU benchmark.', category: 'AI产品' },
  { id: 40, term: 'latency', partOfSpeech: 'n.', meaning: '延迟；从发出请求到收到响应的时间', scenario: '评估 AI 产品用户体验时，关注响应速度指标', example: 'Users abandon AI tools with latency above 3 seconds — speed matters enormously.', category: 'AI产品' },
  { id: 41, term: 'throughput', partOfSpeech: 'n.', meaning: '吞吐量；单位时间内能处理的请求数量', scenario: '评估 AI 系统容量，处理高并发用户场景时使用', example: 'The new inference infrastructure doubled our throughput at the same cost.', category: 'AI产品' },
  { id: 42, term: 'reinforcement learning', partOfSpeech: 'n.', meaning: '强化学习；通过奖惩信号训练 AI 优化长期行为', scenario: '解释 AI 如何通过试错学习最优策略时使用', example: 'Reinforcement learning from human feedback is the key technique behind ChatGPT.', category: 'AI产品' },
  { id: 43, term: 'gradient descent', partOfSpeech: 'n.', meaning: '梯度下降；通过反向传播更新模型权重的优化算法', scenario: '解释神经网络如何学习时使用', example: 'Gradient descent iteratively minimizes the loss function during model training.', category: 'AI产品' },
  { id: 44, term: 'backpropagation', partOfSpeech: 'n.', meaning: '反向传播；计算神经网络梯度的核心算法', scenario: '解释深度学习训练机制时使用', example: 'Backpropagation efficiently computes gradients through all layers of a neural network.', category: 'AI产品' },
  { id: 45, term: 'overfitting', partOfSpeech: 'n.', meaning: '过拟合；模型在训练集上表现好但泛化能力差', scenario: '讨论模型训练质量和测试集性能下降的问题时使用', example: 'Overfitting occurs when a model memorizes the training data instead of learning patterns.', category: 'AI产品' },

  // 编程开发
  { id: 46, term: 'API', partOfSpeech: 'n.', meaning: '应用程序接口；软件系统间通信的规范和接口', scenario: '通过调用 OpenAI、Anthropic 等 AI 服务时使用', example: 'The OpenAI API allows developers to integrate GPT models into their applications.', category: '编程开发' },
  { id: 47, term: 'SDK', partOfSpeech: 'n.', meaning: '软件开发工具包；封装 API 的开发库', scenario: '使用官方提供的编程库快速集成 AI 服务时使用', example: 'The Anthropic SDK for Python simplifies building Claude-powered applications.', category: '编程开发' },
  { id: 48, term: 'endpoint', partOfSpeech: 'n.', meaning: '接口端点；API 可访问的特定 URL 路径', scenario: '与 AI 服务或后端通信时指定具体的 API 路径', example: 'Send your request to the /chat/completions endpoint to generate text responses.', category: '编程开发' },
  { id: 49, term: 'deployment', partOfSpeech: 'n.', meaning: '部署；将应用程序发布到生产环境的过程', scenario: '将 AI 模型或应用发布上线时使用', example: 'Container-based deployment ensures consistency between development and production.', category: '编程开发' },
  { id: 50, term: 'containerization', partOfSpeech: 'n.', meaning: '容器化；用 Docker 等工具将应用打包隔离运行', scenario: '确保 AI 应用在不同环境中一致运行时使用', example: 'Containerization with Docker makes ML model deployment reproducible and scalable.', category: '编程开发' },
  { id: 51, term: 'microservice', partOfSpeech: 'n.', meaning: '微服务；将应用拆分为独立小服务的架构模式', scenario: '设计大规模 AI 应用的后端架构时使用', example: 'Breaking the AI pipeline into microservices allows independent scaling of each component.', category: '编程开发' },
  { id: 52, term: 'DevOps', partOfSpeech: 'n.', meaning: '开发运维一体化；融合开发与运维的文化和实践', scenario: '讨论 AI 应用持续交付和自动化运维时使用', example: 'MLOps extends DevOps practices to handle the unique challenges of ML systems.', category: '编程开发' },
  { id: 53, term: 'CI/CD', partOfSpeech: 'n.', meaning: '持续集成/持续部署；自动化代码测试和发布流程', scenario: '确保代码变更自动测试并安全部署时使用', example: 'A CI/CD pipeline automatically runs tests and deploys the model on every code commit.', category: '编程开发' },
  { id: 54, term: 'version control', partOfSpeech: 'n.', meaning: '版本控制；追踪代码和模型变更历史的系统', scenario: '使用 Git 管理代码或跟踪模型实验时使用', example: 'Good version control practices are essential for reproducible ML experiments.', category: '编程开发' },
  { id: 55, term: 'open source', partOfSpeech: 'adj.', meaning: '开源；代码公开，允许自由使用和修改', scenario: '使用 Llama、Mistral 等开放模型时使用', example: 'Open source models like Llama 3 allow deployment without per-token API costs.', category: '编程开发' },

  // 科技新闻
  { id: 56, term: 'SaaS', partOfSpeech: 'n.', meaning: '软件即服务；通过订阅方式在线提供软件', scenario: '描述 ChatGPT、Notion 等基于订阅的软件产品时使用', example: 'Most AI tools today are delivered as SaaS with monthly subscription pricing.', category: '科技新闻' },
  { id: 57, term: 'PaaS', partOfSpeech: 'n.', meaning: '平台即服务；提供开发和部署平台的云服务', scenario: '描述为开发者提供部署基础设施的云平台时使用', example: 'PaaS offerings like Vercel abstract away server management for AI app developers.', category: '科技新闻' },
  { id: 58, term: 'IaaS', partOfSpeech: 'n.', meaning: '基础设施即服务；按需提供计算、存储等基础资源', scenario: '描述 AWS、Azure 等提供 GPU 算力的云基础设施时使用', example: 'IaaS providers like AWS offer GPU instances for large-scale AI training workloads.', category: '科技新闻' },
  { id: 59, term: 'cloud computing', partOfSpeech: 'n.', meaning: '云计算；通过互联网按需获取计算资源', scenario: '讨论 AI 训练和推理所需的大规模计算资源时使用', example: 'Cloud computing has democratized access to the compute needed for AI training.', category: '科技新闻' },
  { id: 60, term: 'edge computing', partOfSpeech: 'n.', meaning: '边缘计算；在靠近数据源的设备上进行本地计算', scenario: '讨论在手机、IoT 设备上运行小型 AI 模型时使用', example: 'Edge computing enables running AI models locally without sending data to the cloud.', category: '科技新闻' },
  { id: 61, term: 'IoT', partOfSpeech: 'n.', meaning: '物联网；将各种设备连接到互联网的技术生态', scenario: '讨论智能家居、工业传感器等连网设备时使用', example: 'IoT devices generate massive amounts of data that can train specialized AI models.', category: '科技新闻' },
  { id: 62, term: 'blockchain', partOfSpeech: 'n.', meaning: '区块链；去中心化的分布式账本技术', scenario: '讨论加密货币、NFT 或去中心化应用时使用', example: 'Some researchers propose using blockchain to track AI training data provenance.', category: '科技新闻' },
  { id: 63, term: 'generative AI', partOfSpeech: 'n.', meaning: '生成式 AI；能创建原创内容的 AI 系统总称', scenario: '在科技新闻中泛指 AI 创作工具的市场趋势时使用', example: 'Generative AI investment reached $25 billion globally in 2023.', category: '科技新闻' },
  { id: 64, term: 'foundation model', partOfSpeech: 'n.', meaning: '基础模型；在大量数据上预训练的大规模通用模型', scenario: '描述可被微调应用到各种下游任务的通用大模型', example: 'Foundation models like GPT-4 and Claude serve as the base for thousands of AI applications.', category: '科技新闻' },
  { id: 65, term: 'compute', partOfSpeech: 'n.', meaning: '算力；训练和运行 AI 所需的计算资源', scenario: '讨论 AI 军备竞赛和算力投入时使用', example: 'The compute required to train frontier models doubles roughly every six months.', category: '科技新闻' },
  { id: 66, term: 'scaling law', partOfSpeech: 'n.', meaning: '规模定律；模型性能随参数量和数据量增加而提升的规律', scenario: '解释为什么大模型比小模型表现更好时使用', example: 'Scaling laws predict model performance based on compute, data, and parameter count.', category: '大模型' },
  { id: 67, term: 'emergent behavior', partOfSpeech: 'n.', meaning: '涌现能力；随模型规模扩大突然出现的新能力', scenario: '解释为什么大模型能完成小模型完全不具备的任务时使用', example: 'Chain-of-thought reasoning appears as emergent behavior in models above a certain size.', category: '大模型' },
  { id: 68, term: 'model collapse', partOfSpeech: 'n.', meaning: '模型崩塌；用 AI 生成数据训练 AI 导致质量退化的现象', scenario: '讨论 AI 生成内容污染训练数据的风险时使用', example: 'Model collapse is a growing concern as AI-generated content floods the internet.', category: '科技新闻' },
  { id: 69, term: 'mixture of experts', partOfSpeech: 'n.', meaning: '专家混合模型；仅激活部分参数来降低推理成本', scenario: '解释 Mixtral、GPT-4 等模型如何实现高效推理时使用', example: 'Mixture of Experts architecture allows trillion-parameter models to run efficiently.', category: '大模型' },
  { id: 70, term: 'AI regulation', partOfSpeech: 'n.', meaning: 'AI 监管；政府对 AI 开发和使用的法律规范', scenario: '讨论欧盟 AI 法案、中国 AI 新规等政策动态时使用', example: 'The EU AI Act introduces risk-based requirements for AI systems in the European market.', category: '科技新闻' },
]
