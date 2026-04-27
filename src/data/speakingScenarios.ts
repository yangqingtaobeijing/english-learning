export interface DialogueTurn {
  role: 'ai' | 'user'
  text: string
  hint?: string
}

export interface SpeakingScenario {
  id: string
  name: string
  icon: string
  level: '初级' | '中级' | '高级'
  description: string
  dialogue: DialogueTurn[]
}

export const speakingScenarios: SpeakingScenario[] = [
  {
    id: 'coffee-shop',
    name: '咖啡厅点单',
    icon: '☕',
    level: '初级',
    description: '你走进一家星巴克，咖啡师正在等待你点单。练习如何用英文点一杯定制咖啡。',
    dialogue: [
      { role: 'ai', text: "Hi there! Welcome to Brew & Bean. What can I get started for you today?", hint: undefined },
      { role: 'user', text: "", hint: "你可以说：I'd like a large latte with oat milk, please. / Could I get an iced Americano?" },
      { role: 'ai', text: "Great choice! Would you like any syrups or flavors added to that?", hint: undefined },
      { role: 'user', text: "", hint: "你可以说：Could I have one pump of vanilla syrup? / No flavors, just the coffee please." },
      { role: 'ai', text: "Got it. And can I get a name for the order?", hint: undefined },
      { role: 'user', text: "", hint: "你可以说你的名字，或者说：Just write 'Wei', please." },
      { role: 'ai', text: "Perfect, Wei! That'll be ready in about 3 minutes. Will that be cash or card?", hint: undefined },
      { role: 'user', text: "", hint: "你可以说：Card, please. / I'll pay by credit card." },
      { role: 'ai', text: "Awesome, all set! Here's your receipt. Is there anything else I can help you with?", hint: undefined },
      { role: 'user', text: "", hint: "你可以说：No, that's all. Thank you! / Actually, do you have any pastries today?" },
      { role: 'ai', text: "You're all set! Your latte will be right up. Enjoy your day!", hint: undefined },
      { role: 'user', text: "", hint: "你可以说：Thanks so much! Have a great day too!" },
    ]
  },
  {
    id: 'hotel-checkin',
    name: '酒店入住',
    icon: '🏨',
    level: '初级',
    description: '你抵达一家城市酒店，在前台办理入住手续。你的预订信息在手机里。',
    dialogue: [
      { role: 'ai', text: "Good evening! Welcome to The Grand Hotel. Do you have a reservation with us?", hint: undefined },
      { role: 'user', text: "", hint: "你可以说：Yes, I have a reservation under the name Zhang Wei. / I booked a room for two nights." },
      { role: 'ai', text: "Let me pull that up. I see a standard double room for two nights. May I see your passport?", hint: undefined },
      { role: 'user', text: "", hint: "你可以说：Sure, here it is. / Of course, one moment please." },
      { role: 'ai', text: "Perfect, thank you. Would you like to pay with the card on file, or a different method?", hint: undefined },
      { role: 'user', text: "", hint: "你可以说：I'll pay with this credit card. / Please use the card on file." },
      { role: 'ai', text: "Wonderful. You're in room 1208 on the 12th floor. The elevator is just down the hall. Any special requests?", hint: undefined },
      { role: 'user', text: "", hint: "你可以说：Could I have a wake-up call at 7 AM? / Is there a gym I can use?" },
      { role: 'ai', text: "I've noted your wake-up call for 7 AM. Checkout is at noon. Is there anything else you need?", hint: undefined },
      { role: 'user', text: "", hint: "你可以说：That's all, thank you! / Where can I store my luggage after checkout?" },
      { role: 'ai', text: "Of course! We have a luggage room by the lobby. Enjoy your stay, Mr. Zhang!", hint: undefined },
      { role: 'user', text: "", hint: "你可以说：Thank you very much! / Great, I appreciate it." },
    ]
  },
  {
    id: 'job-interview',
    name: '英文面试',
    icon: '💼',
    level: '高级',
    description: '你正在参加一家科技公司的产品经理职位英文面试。面试官正在考察你的工作经验和能力。',
    dialogue: [
      { role: 'ai', text: "Thanks for coming in today. Could you start by telling me a bit about yourself and your background?", hint: undefined },
      { role: 'user', text: "", hint: "你可以说：I have 8 years of experience in product management, mostly in AI/tech companies. I've led cross-functional teams of up to 20 people." },
      { role: 'ai', text: "Impressive background. Can you walk me through a product you're most proud of shipping?", hint: undefined },
      { role: 'user', text: "", hint: "你可以说：I led the launch of our AI-powered recommendation engine, which increased user retention by 35% within the first quarter." },
      { role: 'ai', text: "That's a solid result. How do you typically handle conflicts between engineering and design teams?", hint: undefined },
      { role: 'user', text: "", hint: "你可以说：I facilitate alignment sessions where both teams understand the constraints and trade-offs. I focus on shared goals rather than individual preferences." },
      { role: 'ai', text: "Good approach. What excites you most about this role specifically at our company?", hint: undefined },
      { role: 'user', text: "", hint: "你可以说：I'm particularly drawn to your focus on LLM products. I believe there's an enormous opportunity to make AI genuinely useful for enterprise customers." },
      { role: 'ai', text: "We agree. One last question — where do you see yourself in 3 years?", hint: undefined },
      { role: 'user', text: "", hint: "你可以说：I'd love to grow into a leadership role where I can shape product strategy at a company-wide level and mentor junior PMs." },
      { role: 'ai', text: "Thank you — that's a thoughtful answer. We'll be in touch within the week. Do you have any questions for us?", hint: undefined },
      { role: 'user', text: "", hint: "你可以说：Yes, I'd love to understand what the biggest product challenge you're facing right now is." },
    ]
  },
  {
    id: 'airport-help',
    name: '机场问路',
    icon: '✈️',
    level: '初级',
    description: '你在一个大型国际机场，不确定登机口的位置，需要向机场工作人员寻求帮助。',
    dialogue: [
      { role: 'ai', text: "Good morning! Can I help you find something?", hint: undefined },
      { role: 'user', text: "", hint: "你可以说：Yes, please. I'm looking for gate B42. My flight boards in 40 minutes." },
      { role: 'ai', text: "Gate B42 is in Terminal B. You'll need to take the shuttle train — it's about a 10-minute ride.", hint: undefined },
      { role: 'user', text: "", hint: "你可以说：Oh, I didn't realize I needed to change terminals. Where do I catch the shuttle?" },
      { role: 'ai', text: "Head through security re-screening first, then follow the signs for the Inter-Terminal Train on level 2.", hint: undefined },
      { role: 'user', text: "", hint: "你可以说：Do I need to go through security again even though I've already cleared it?" },
      { role: 'ai', text: "Yes, unfortunately — it's required when transferring between terminals. It usually takes about 5 minutes.", hint: undefined },
      { role: 'user', text: "", hint: "你可以说：Okay, I think I'll make it. Is there anywhere to grab a quick coffee on the way?" },
      { role: 'ai', text: "There's a Costa Coffee right before the security checkpoint — grab one on your way through!", hint: undefined },
      { role: 'user', text: "", hint: "你可以说：Perfect, thank you so much for your help!" },
      { role: 'ai', text: "You're welcome! Have a safe flight!", hint: undefined },
      { role: 'user', text: "", hint: "你可以说：Thank you! Have a wonderful day!" },
    ]
  },
  {
    id: 'tech-conference',
    name: 'AI技术交流',
    icon: '🤖',
    level: '高级',
    description: '你在一场AI技术大会上，和一位来自旧金山的AI研究员在休息室聊天。',
    dialogue: [
      { role: 'ai', text: "Hi! Great talk earlier — I was particularly interested in your point about RAG vs fine-tuning trade-offs.", hint: undefined },
      { role: 'user', text: "", hint: "你可以说：Thanks! It's a debate I find fascinating. I think the answer really depends on your latency requirements and how dynamic your knowledge base is." },
      { role: 'ai', text: "Absolutely. We've been experimenting with hybrid approaches — using RAG for factual queries and fine-tuned models for stylistic consistency.", hint: undefined },
      { role: 'user', text: "", hint: "你可以说：That's clever. Have you seen significant improvements in hallucination rates with that approach?" },
      { role: 'ai', text: "Yes, roughly a 40% reduction in hallucinations on our evaluation set. Though of course the benchmarks don't always reflect real-world performance.", hint: undefined },
      { role: 'user', text: "", hint: "你可以说：That's a real challenge. We've been building our own eval framework because existing benchmarks felt too narrow for our use case." },
      { role: 'ai', text: "What domain are you building for, if you don't mind sharing?", hint: undefined },
      { role: 'user', text: "", hint: "你可以说：We're focused on legal and compliance use cases — accuracy is non-negotiable there. What about your team?" },
      { role: 'ai', text: "We're working on enterprise knowledge management — helping large organizations find information across siloed systems.", hint: undefined },
      { role: 'user', text: "", hint: "你可以说：Fascinating. The context window limitations must be a real constraint when dealing with large documents." },
      { role: 'ai', text: "It is — though the 128k context models are helping enormously. Hey, we should exchange contact info and continue this discussion.", hint: undefined },
      { role: 'user', text: "", hint: "你可以说：Absolutely! I'd love to follow up. Here's my LinkedIn — let's definitely stay in touch." },
    ]
  },
  {
    id: 'doctor-visit',
    name: '就医问诊',
    icon: '🏥',
    level: '中级',
    description: '你在国外感到不舒服，去当地的诊所就诊，需要向医生描述症状。',
    dialogue: [
      { role: 'ai', text: "Good morning. I'm Dr. Chen. What seems to be the problem today?", hint: undefined },
      { role: 'user', text: "", hint: "你可以说：I've had a bad headache and fever for the past two days. I also have a sore throat." },
      { role: 'ai', text: "I see. How high has your fever been? And are you experiencing any other symptoms like a cough or body aches?", hint: undefined },
      { role: 'user', text: "", hint: "你可以说：My temperature was about 38.5 degrees this morning. I have some body aches but no cough." },
      { role: 'ai', text: "Have you taken any medication so far? And do you have any known allergies to medications?", hint: undefined },
      { role: 'user', text: "", hint: "你可以说：I took some ibuprofen which helped a little. I'm allergic to penicillin — is that important?" },
      { role: 'ai', text: "Yes, very important — thank you for mentioning that. I'll take a look at your throat and check your temperature.", hint: undefined },
      { role: 'user', text: "", hint: "你可以说：Of course. Should I be worried? I'm traveling and need to fly back in three days." },
      { role: 'ai', text: "Based on your symptoms, it looks like a viral throat infection. I'll prescribe some antibiotics that are safe given your allergy.", hint: undefined },
      { role: 'user', text: "", hint: "你可以说：Will I be okay to fly in three days? And how long should I take the antibiotics?" },
      { role: 'ai', text: "You should be fine to fly if you rest and complete the antibiotic course. Take them for 7 days and avoid alcohol.", hint: undefined },
      { role: 'user', text: "", hint: "你可以说：Thank you, doctor. Is there a pharmacy nearby where I can fill this prescription?" },
    ]
  },
  {
    id: 'restaurant-order',
    name: '餐厅点餐',
    icon: '🍽️',
    level: '初级',
    description: '你在纽约的一家美式餐厅，这是午餐时间，服务员来为你点单。',
    dialogue: [
      { role: 'ai', text: "Hi, welcome! Are you ready to order, or do you need a few more minutes?", hint: undefined },
      { role: 'user', text: "", hint: "你可以说：I think I'm ready. Could I start with the soup of the day? / I need a couple more minutes, please." },
      { role: 'ai', text: "Today's soup is a New England clam chowder — it's delicious. What would you like for your main course?", hint: undefined },
      { role: 'user', text: "", hint: "你可以说：I'll have the grilled chicken sandwich, please. / Could you tell me more about the salmon? Is it wild-caught?" },
      { role: 'ai', text: "Great choice! The salmon is Atlantic farm-raised. Any substitutions? It comes with fries, but we can swap for a salad.", hint: undefined },
      { role: 'user', text: "", hint: "你可以说：Could I get a side salad instead of the fries? With the dressing on the side, please." },
      { role: 'ai', text: "Of course! And to drink?", hint: undefined },
      { role: 'user', text: "", hint: "你可以说：Just water for now, thanks. / I'd like an iced tea, please." },
      { role: 'ai', text: "Perfect. I'll put that in right away. Let me know if you need anything else!", hint: undefined },
      { role: 'user', text: "", hint: "你可以说：Thank you! Also, is there Wi-Fi here? / Could I also see the dessert menu?" },
      { role: 'ai', text: "The Wi-Fi password is on the back of your menu! I'll be back with your water shortly.", hint: undefined },
      { role: 'user', text: "", hint: "你可以说：Perfect, thank you so much!" },
    ]
  },
  {
    id: 'shopping',
    name: '购物砍价',
    icon: '🛍️',
    level: '中级',
    description: '你在巴黎一家精品店，看中了一件设计师外套，想了解更多细节并进行价格谈判。',
    dialogue: [
      { role: 'ai', text: "Bonjour! Welcome. Are you looking for anything in particular today?", hint: undefined },
      { role: 'user', text: "", hint: "你可以说：Yes, I'm interested in that blue coat in the window. Could I take a closer look?" },
      { role: 'ai', text: "Of course — it's one of our bestsellers! It's a hand-stitched wool blend by a local designer. Would you like to try it on?", hint: undefined },
      { role: 'user', text: "", hint: "你可以说：Yes, please! I'm usually a size medium. Do you have it in a size that might fit me?" },
      { role: 'ai', text: "Our medium should be perfect for you. The fitting room is just over there. Take your time!", hint: undefined },
      { role: 'user', text: "", hint: "你可以说：It fits beautifully! What's the price? / The shoulders feel a bit tight — do you have a large?" },
      { role: 'ai', text: "The coat is priced at €380. We're currently running a 10% loyalty discount if you sign up for our newsletter.", hint: undefined },
      { role: 'user', text: "", hint: "你可以说：That's a bit steep for my budget. Is there any flexibility on the price if I pay in cash?" },
      { role: 'ai', text: "For cash payment, I can offer you 15% off — bringing it to €323. That's the best I can do!", hint: undefined },
      { role: 'user', text: "", hint: "你可以说：That works for me! I'll take it. Do you offer gift wrapping?" },
      { role: 'ai', text: "Absolutely! Gift wrapping is complimentary. Shall I pack it up for you?", hint: undefined },
      { role: 'user', text: "", hint: "你可以说：Yes please! And could I get a receipt for customs declaration?" },
    ]
  },
  {
    id: 'small-talk',
    name: '职场闲聊',
    icon: '😊',
    level: '中级',
    description: '公司下午茶时间，你和一位来自纽约总部的外国同事聊天，这是你们第一次相遇。',
    dialogue: [
      { role: 'ai', text: "Hey! Are you also on the product team? I don't think we've met — I'm Alex, from the New York office.", hint: undefined },
      { role: 'user', text: "", hint: "你可以说：Hi Alex! I'm Wei, nice to meet you. Yes, I lead the China product team. How long are you in town for?" },
      { role: 'ai', text: "I'm here for two weeks — getting to know the Beijing team. How long have you been with the company?", hint: undefined },
      { role: 'user', text: "", hint: "你可以说：About three years now. Time flies! I started right when we launched the AI product line." },
      { role: 'ai', text: "That must have been exciting! How do you find the pace of working in AI? It moves so fast.", hint: undefined },
      { role: 'user', text: "", hint: "你可以说：Honestly, it's exhilarating but exhausting. Things that were cutting-edge six months ago are already outdated." },
      { role: 'ai', text: "Ha, I feel that! Any local food recommendations while I'm here? I've only had Peking Duck so far.", hint: undefined },
      { role: 'user', text: "", hint: "你可以说：Oh, you need to try hot pot! And there's an amazing street food market near the office on Friday evenings." },
      { role: 'ai', text: "Count me in for Friday! Hey, I'd love to learn more about the Chinese market — maybe grab lunch sometime?", hint: undefined },
      { role: 'user', text: "", hint: "你可以说：Absolutely, I'd enjoy that. How about Tuesday? There's a great Sichuan place nearby." },
      { role: 'ai', text: "Tuesday works perfectly. See you then! And thanks for the food tips.", hint: undefined },
      { role: 'user', text: "", hint: "你可以说：Great, looking forward to it! See you Tuesday, Alex." },
    ]
  },
  {
    id: 'travel-planning',
    name: '旅行规划',
    icon: '🗺️',
    level: '中级',
    description: '你在旅行社咨询欧洲10日游的行程，旅游顾问正在了解你的需求和偏好。',
    dialogue: [
      { role: 'ai', text: "Hello! I understand you're interested in a Europe trip. What destinations are you considering?", hint: undefined },
      { role: 'user', text: "", hint: "你可以说：I'd love to visit Paris, Rome, and maybe Barcelona. It's for 10 days in September." },
      { role: 'ai', text: "That's a lovely combination! Are you looking for a guided tour or more of a self-guided itinerary?", hint: undefined },
      { role: 'user', text: "", hint: "你可以说：I'd prefer self-guided — I like the freedom to explore at my own pace." },
      { role: 'ai', text: "Great choice for those cities. What's your approximate budget per person for the trip?", hint: undefined },
      { role: 'user', text: "", hint: "你可以说：I'm thinking around $3,000 to $4,000 per person, not including flights." },
      { role: 'ai', text: "That's very workable! Do you prefer boutique hotels or mainstream chains? And any dietary restrictions we should note?", hint: undefined },
      { role: 'user', text: "", hint: "你可以说：Boutique hotels with character would be ideal. And I don't eat pork, which is important to flag in each city." },
      { role: 'ai', text: "Noted. September is beautiful in all three cities. Would you like a few days in each, or spend more time in one?", hint: undefined },
      { role: 'user', text: "", hint: "你可以说：I'd love 4 days in Paris, 3 in Rome, and 3 in Barcelona. Does that make logistical sense?" },
      { role: 'ai', text: "Perfect split! Paris to Rome by flight is about 2 hours, then Rome to Barcelona is also about 2 hours. Very manageable.", hint: undefined },
      { role: 'user', text: "", hint: "你可以说：That sounds perfect. Can you put together a rough itinerary and send it to me by tomorrow?" },
    ]
  },
]
