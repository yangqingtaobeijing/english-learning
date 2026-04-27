export interface Phrase {
  english: string
  chinese: string
  phonetic: string
}

export interface DialogueLine {
  role: 'A' | 'B'
  english: string
  chinese: string
}

export interface TravelScene {
  id: string
  name: string
  icon: string
  description: string
  phrases: Phrase[]
  dialogue: DialogueLine[]
}

export const travelScenes: TravelScene[] = [
  {
    id: 'airport',
    name: '机场',
    icon: '✈️',
    description: '从值机到登机，覆盖机场全流程常用英语',
    phrases: [
      { english: "I'd like to check in for my flight.", chinese: "我想办理值机手续。", phonetic: "/aɪd laɪk tə tʃek ɪn fɔːr maɪ flaɪt/" },
      { english: "I have one piece of luggage to check.", chinese: "我有一件行李要托运。", phonetic: "/aɪ hæv wʌn piːs əv ˈlʌɡɪdʒ tə tʃek/" },
      { english: "Can I have an aisle seat, please?", chinese: "请给我安排一个靠过道的座位好吗？", phonetic: "/kæn aɪ hæv ən aɪl siːt, pliːz/" },
      { english: "My flight has been delayed. What should I do?", chinese: "我的航班延误了。我应该怎么办？", phonetic: "/maɪ flaɪt hæz bɪn dɪˈleɪd. wɒt ʃʊd aɪ duː/" },
      { english: "Where is the departure gate for flight AA123?", chinese: "AA123航班的登机口在哪里？", phonetic: "/wer ɪz ðə dɪˈpɑːrtʃər ɡeɪt fɔːr flaɪt AA123/" },
      { english: "Is this the line for security check?", chinese: "这是安检的队伍吗？", phonetic: "/ɪz ðɪs ðə laɪn fɔːr sɪˈkjʊərɪti tʃek/" },
      { english: "I need to remove my laptop from my bag.", chinese: "我需要把笔记本电脑从包里拿出来。", phonetic: "/aɪ niːd tə rɪˈmuːv maɪ ˈlæptɒp frəm maɪ bæɡ/" },
      { english: "Does this flight offer in-flight meals?", chinese: "这趟航班提供机上餐食吗？", phonetic: "/dʌz ðɪs flaɪt ˈɒfər ɪn-flaɪt miːlz/" },
      { english: "How long is the connecting time?", chinese: "中转时间有多长？", phonetic: "/haʊ lɒŋ ɪz ðə kəˈnektɪŋ taɪm/" },
      { english: "I missed my connecting flight. Can you help me rebook?", chinese: "我误了转机航班。你能帮我重新预订吗？", phonetic: "/aɪ mɪst maɪ kəˈnektɪŋ flaɪt. kæn juː help miː ˌriːˈbʊk/" },
      { english: "Where is the baggage claim area?", chinese: "行李提取处在哪里？", phonetic: "/wer ɪz ðə ˈbæɡɪdʒ kleɪm ˈeəriə/" },
      { english: "My luggage appears to be lost.", chinese: "我的行李好像丢了。", phonetic: "/maɪ ˈlʌɡɪdʒ əˈpɪərz tə biː lɒst/" },
      { english: "Please fill out this customs declaration form.", chinese: "请填写这份海关申报表。", phonetic: "/pliːz fɪl aʊt ðɪs ˈkʌstəmz ˌdekləˈreɪʃn fɔːm/" },
      { english: "Do I need to declare these goods?", chinese: "我需要申报这些物品吗？", phonetic: "/duː aɪ niːd tə dɪˈkler ðiːz ɡʊdz/" },
    ],
    dialogue: [
      { role: 'A', english: "Good morning. I'd like to check in for flight BA286 to London.", chinese: "早上好。我想办理BA286次飞往伦敦的航班值机手续。" },
      { role: 'B', english: "Good morning! May I see your passport and booking confirmation, please?", chinese: "早上好！请出示您的护照和订票确认单好吗？" },
      { role: 'A', english: "Sure, here they are. I also have one suitcase to check.", chinese: "当然，在这里。我还有一件行李箱要托运。" },
      { role: 'B', english: "Your bag weighs 23 kilos — that's within the limit. Do you have a seat preference?", chinese: "您的包重23公斤——在限额之内。您有座位偏好吗？" },
      { role: 'A', english: "An aisle seat near the front would be great, if possible.", chinese: "如果可能的话，前面的靠过道座位就很好。" },
      { role: 'B', english: "I've assigned you seat 12C. Boarding starts at Gate 22 in about two hours.", chinese: "我给您安排了12C座位。大约两小时后在22号登机口开始登机。" },
      { role: 'A', english: "Is there a lounge I can use in the meantime?", chinese: "这期间我可以使用候机室吗？" },
      { role: 'B', english: "Yes, the business lounge is on level 3. Enjoy your flight!", chinese: "可以的，商务休息室在3楼。祝您旅途愉快！" },
    ]
  },
  {
    id: 'hotel',
    name: '酒店',
    icon: '🏨',
    description: '入住退房、设施请求、问题处理全覆盖',
    phrases: [
      { english: "I have a reservation under the name Zhang.", chinese: "我以张的名义预订了房间。", phonetic: "/aɪ hæv ə ˌrezəˈveɪʃn ˈʌndər ðə neɪm ʒæŋ/" },
      { english: "Could I get an early check-in?", chinese: "我可以提前入住吗？", phonetic: "/kʊd aɪ ɡet ən ˈɜːli tʃek ɪn/" },
      { english: "What time is check-out?", chinese: "退房时间是几点？", phonetic: "/wɒt taɪm ɪz tʃek aʊt/" },
      { english: "Can I extend my stay by one night?", chinese: "我可以延住一晚吗？", phonetic: "/kæn aɪ ɪkˈstend maɪ steɪ baɪ wʌn naɪt/" },
      { english: "The air conditioning isn't working properly.", chinese: "空调运行不正常。", phonetic: "/ðə er kənˈdɪʃənɪŋ ɪznt ˈwɜːrkɪŋ ˈprɒpəli/" },
      { english: "Could you send someone to fix the hot water?", chinese: "你能派人来修热水吗？", phonetic: "/kʊd juː send ˈsʌmwʌn tə fɪks ðə hɒt ˈwɔːtər/" },
      { english: "I'd like a wake-up call at 7 AM, please.", chinese: "请在早上7点叫我起床。", phonetic: "/aɪd laɪk ə ˈweɪk ʌp kɔːl æt sevn eɪem, pliːz/" },
      { english: "Is breakfast included in the room rate?", chinese: "早餐包含在房价里吗？", phonetic: "/ɪz ˈbrekfəst ɪnˈkluːdɪd ɪn ðə ruːm reɪt/" },
      { english: "Could I have some extra towels, please?", chinese: "请给我多几条毛巾好吗？", phonetic: "/kʊd aɪ hæv sʌm ˈekstrə ˈtaʊəlz, pliːz/" },
      { english: "Is there a gym or swimming pool in the hotel?", chinese: "酒店里有健身房或游泳池吗？", phonetic: "/ɪz ðer ə dʒɪm ɔːr ˈswɪmɪŋ puːl ɪn ðə həʊˈtel/" },
      { english: "What's the Wi-Fi password?", chinese: "Wi-Fi密码是什么？", phonetic: "/wɒts ðə ˌdʌbljuːˈaɪˈfaɪ ˈpæswɜːd/" },
      { english: "Could I store my luggage after checkout?", chinese: "退房后我可以寄存行李吗？", phonetic: "/kʊd aɪ stɔːr maɪ ˈlʌɡɪdʒ ˈɑːftər ˈtʃekaʊt/" },
      { english: "I'd like to upgrade to a room with a better view.", chinese: "我想升级到景观更好的房间。", phonetic: "/aɪd laɪk tə ʌpˈɡreɪd tə ə ruːm wɪð ə ˈbetər vjuː/" },
    ],
    dialogue: [
      { role: 'A', english: "Hello, I have a reservation for three nights. My name is Li Wei.", chinese: "你好，我预订了三晚。我叫李伟。" },
      { role: 'B', english: "Welcome, Mr. Li! I've found your reservation. You booked a standard double room.", chinese: "欢迎，李先生！我找到了您的预订。您预订了一间标准双人间。" },
      { role: 'A', english: "Actually, I was wondering if an upgrade is available. Perhaps a room with a city view?", chinese: "实际上，我想问一下是否可以升级。也许要一间城市景观的房间？" },
      { role: 'B', english: "You're in luck — we have a deluxe city view room available at a supplement of $30 per night.", chinese: "您运气不错——我们有一间豪华城市景观房可用，每晚需补差价30美元。" },
      { role: 'A', english: "That sounds perfect. I'll take it. Could I also request a late checkout at noon?", chinese: "听起来很好。我要了。我还能申请中午晚退房吗？" },
      { role: 'B', english: "Of course. I'll note a 12 PM checkout for you. Breakfast is served from 7 to 10 AM in the restaurant.", chinese: "当然可以。我为您备注中午12点退房。早餐在餐厅从7点到10点供应。" },
    ]
  },
  {
    id: 'restaurant',
    name: '餐厅',
    icon: '🍽️',
    description: '点餐、过敏告知、结账小费，餐厅英语全搞定',
    phrases: [
      { english: "A table for two, please.", chinese: "请给我们安排一张两人桌。", phonetic: "/ə ˈteɪbl fɔːr tuː, pliːz/" },
      { english: "Do you have any vegetarian options?", chinese: "你们有素食选项吗？", phonetic: "/duː juː hæv eni ˌvedʒɪˈteəriən ˈɒpʃnz/" },
      { english: "I'm allergic to shellfish. Is this dish safe for me?", chinese: "我对贝类过敏。这道菜我能吃吗？", phonetic: "/aɪm əˈlɜːrdʒɪk tə ˈʃelfɪʃ. ɪz ðɪs dɪʃ seɪf fɔːr miː/" },
      { english: "Could I see the menu, please?", chinese: "请给我看菜单好吗？", phonetic: "/kʊd aɪ siː ðə ˈmenjuː, pliːz/" },
      { english: "What do you recommend?", chinese: "你推荐什么？", phonetic: "/wɒt duː juː ˌrekəˈmend/" },
      { english: "I'll have the grilled salmon, please.", chinese: "我要烤三文鱼。", phonetic: "/aɪl hæv ðə ɡrɪld ˈsæmən, pliːz/" },
      { english: "Could we get some more water, please?", chinese: "请再给我们一些水好吗？", phonetic: "/kʊd wiː ɡet sʌm mɔːr ˈwɔːtər, pliːz/" },
      { english: "Excuse me, we've been waiting for 20 minutes.", chinese: "不好意思，我们已经等了20分钟了。", phonetic: "/ɪkˈskjuːz miː, wiːv bɪn ˈweɪtɪŋ fɔːr ˈtwenti ˈmɪnɪts/" },
      { english: "Could I have the check, please?", chinese: "请给我账单好吗？", phonetic: "/kʊd aɪ hæv ðə tʃek, pliːz/" },
      { english: "Is the service charge included?", chinese: "服务费包含在内了吗？", phonetic: "/ɪz ðə ˈsɜːrvɪs tʃɑːrdʒ ɪnˈkluːdɪd/" },
      { english: "Could we split the bill?", chinese: "我们可以AA制吗？", phonetic: "/kʊd wiː splɪt ðə bɪl/" },
      { english: "This is not what I ordered.", chinese: "这不是我点的菜。", phonetic: "/ðɪs ɪz nɒt wɒt aɪ ˈɔːrdərd/" },
      { english: "Could we have a table outside on the terrace?", chinese: "我们可以坐露台的户外餐桌吗？", phonetic: "/kʊd wiː hæv ə ˈteɪbl ˌaʊtˈsaɪd ɒn ðə ˈterəs/" },
    ],
    dialogue: [
      { role: 'A', english: "Good evening. Do you have a table for two available?", chinese: "晚上好。你们有两人桌吗？" },
      { role: 'B', english: "Of course! Follow me, please. Here's your table. Can I start you off with some drinks?", chinese: "当然！请跟我来。这是您的桌子。我先给您拿点饮料吗？" },
      { role: 'A', english: "Yes, two sparkling waters, please. We also have a question — I'm lactose intolerant.", chinese: "好的，请给我们两杯气泡水。我们还有个问题——我乳糖不耐受。" },
      { role: 'B', english: "Thank you for letting me know. I'll mark that and our chef can adjust most dishes. What are you considering?", chinese: "谢谢您告知。我会做标记，我们的主厨可以调整大多数菜肴。您在考虑什么菜？" },
      { role: 'A', english: "The risotto looks great, but it says it has cream. Can they make it without?", chinese: "意式烩饭看起来不错，但上面写有奶油。他们能不放吗？" },
      { role: 'B', english: "Absolutely — we can substitute with olive oil. Anything else for your companion?", chinese: "当然可以——我们可以用橄榄油替代。您的同伴还要点什么吗？" },
      { role: 'A', english: "She'll have the grilled sea bass. And could we get some bread to start?", chinese: "她要烤鲈鱼。我们可以先来些面包吗？" },
      { role: 'B', english: "Of course. I'll have your bread out in a moment. Enjoy your evening!", chinese: "当然。我马上把面包端出来。祝您晚上愉快！" },
    ]
  },
  {
    id: 'transport',
    name: '交通',
    icon: '🚇',
    description: '问路、打车、地铁购票，出行无障碍',
    phrases: [
      { english: "Excuse me, how do I get to the city center?", chinese: "请问，我怎么去市中心？", phonetic: "/ɪkˈskjuːz miː, haʊ duː aɪ ɡet tə ðə ˈsɪti ˈsentər/" },
      { english: "How far is it from here to the museum?", chinese: "从这里到博物馆有多远？", phonetic: "/haʊ fɑːr ɪz ɪt frəm hɪər tə ðə mjuːˈziːəm/" },
      { english: "Is there a direct bus to the airport?", chinese: "有直达机场的巴士吗？", phonetic: "/ɪz ðer ə dɪˈrekt bʌs tə ðə ˈerpɔːrt/" },
      { english: "Could you take me to this address?", chinese: "你能送我去这个地址吗？", phonetic: "/kʊd juː teɪk miː tə ðɪs ˈædrɛs/" },
      { english: "How much is the fare to downtown?", chinese: "去市区的车费是多少？", phonetic: "/haʊ mʌtʃ ɪz ðə fer tə ˈdaʊntaʊn/" },
      { english: "Please turn on the meter.", chinese: "请打开计价器。", phonetic: "/pliːz tɜːrn ɒn ðə ˈmiːtər/" },
      { english: "Could you please drive more slowly?", chinese: "请开慢一点好吗？", phonetic: "/kʊd juː pliːz draɪv mɔːr ˈsloʊli/" },
      { english: "Where can I buy a subway ticket?", chinese: "我在哪里可以买地铁票？", phonetic: "/wer kæn aɪ baɪ ə ˈsʌbweɪ ˈtɪkɪt/" },
      { english: "Which line goes to Times Square?", chinese: "哪条线路去时代广场？", phonetic: "/wɪtʃ laɪn ɡoʊz tə taɪmz skwer/" },
      { english: "Is this seat taken?", chinese: "这个座位有人吗？", phonetic: "/ɪz ðɪs siːt ˈteɪkən/" },
      { english: "Could you tell me when we reach Central Station?", chinese: "到中央车站时能告诉我一声吗？", phonetic: "/kʊd juː tel miː wen wiː riːtʃ ˈsentrəl ˈsteɪʃn/" },
      { english: "I think I got on the wrong train.", chinese: "我想我搭错火车了。", phonetic: "/aɪ θɪŋk aɪ ɡɒt ɒn ðə rɒŋ treɪn/" },
      { english: "Can I rent a bicycle here?", chinese: "我可以在这里租自行车吗？", phonetic: "/kæn aɪ rent ə ˈbaɪsɪkl hɪər/" },
    ],
    dialogue: [
      { role: 'A', english: "Excuse me, I'm trying to get to the Louvre Museum. Am I going the right way?", chinese: "不好意思，我想去卢浮宫博物馆。我走的方向对吗？" },
      { role: 'B', english: "Not quite — you're heading in the opposite direction. Take the Metro Line 1 to Palais Royal.", chinese: "不太对——你朝反方向走了。坐地铁1号线到皇家宫殿站。" },
      { role: 'A', english: "Oh no! How far is the nearest Metro station from here?", chinese: "哦不！最近的地铁站离这里有多远？" },
      { role: 'B', english: "About a 5-minute walk — turn left at the next corner and it's straight ahead.", chinese: "大约步行5分钟——在下一个路口左转，然后一直走就到了。" },
      { role: 'A', english: "And do I need to buy a specific ticket, or is a day pass worth it?", chinese: "我需要买特定的票，还是买一日通票更划算？" },
      { role: 'B', english: "If you're taking more than four rides today, a day pass is definitely worth it.", chinese: "如果你今天乘坐超过四次，一日通票绝对划算。" },
    ]
  },
  {
    id: 'shopping',
    name: '购物',
    icon: '🛍️',
    description: '询价、试穿、退换货，购物英语一网打尽',
    phrases: [
      { english: "How much does this cost?", chinese: "这个多少钱？", phonetic: "/haʊ mʌtʃ dʌz ðɪs kɒst/" },
      { english: "Do you have this in a smaller size?", chinese: "你们有更小的码吗？", phonetic: "/duː juː hæv ðɪs ɪn ə ˈsmɔːlər saɪz/" },
      { english: "Can I try this on?", chinese: "我可以试穿一下吗？", phonetic: "/kæn aɪ traɪ ðɪs ɒn/" },
      { english: "Do you offer any discounts?", chinese: "你们有折扣吗？", phonetic: "/duː juː ˈɒfər ˈeni dɪsˈkaʊnts/" },
      { english: "Is this on sale?", chinese: "这个打折吗？", phonetic: "/ɪz ðɪs ɒn seɪl/" },
      { english: "I'll take this one, please.", chinese: "我要这个，谢谢。", phonetic: "/aɪl teɪk ðɪs wʌn, pliːz/" },
      { english: "Do you accept credit cards?", chinese: "你们接受信用卡吗？", phonetic: "/duː juː əkˈsept ˈkredɪt kɑːrdz/" },
      { english: "Can I have a receipt, please?", chinese: "请给我一张收据好吗？", phonetic: "/kæn aɪ hæv ə rɪˈsiːt, pliːz/" },
      { english: "I'd like to return this item — it's defective.", chinese: "我想退还这件商品——它有缺陷。", phonetic: "/aɪd laɪk tə rɪˈtɜːrn ðɪs ˈaɪtəm — ɪts dɪˈfektɪv/" },
      { english: "Can I exchange this for a different color?", chinese: "我可以换一个不同颜色的吗？", phonetic: "/kæn aɪ ɪksˈtʃeɪndʒ ðɪs fɔːr ə ˈdɪfrənt ˈkʌlər/" },
      { english: "What's your return policy?", chinese: "你们的退货政策是什么？", phonetic: "/wɒts jɔːr rɪˈtɜːrn ˈpɒlɪsi/" },
      { english: "Could you gift-wrap this for me?", chinese: "你们能给我包装成礼品吗？", phonetic: "/kʊd juː ˈɡɪftrræp ðɪs fɔːr miː/" },
      { english: "Is there a tax refund for tourists?", chinese: "对游客有退税服务吗？", phonetic: "/ɪz ðer ə tæks rɪˈfʌnd fɔːr ˈtʊərɪsts/" },
    ],
    dialogue: [
      { role: 'A', english: "Hi, I'm looking for a leather bag — something practical for travel.", chinese: "你好，我在找一个皮包——适合旅行的实用款。" },
      { role: 'B', english: "Great choice! We have several options. Are you looking for a shoulder bag or a backpack?", chinese: "好选择！我们有几个选项。您在找单肩包还是双肩包？" },
      { role: 'A', english: "A shoulder bag, I think. Something that can hold a laptop.", chinese: "单肩包吧，我想。能放笔记本电脑的那种。" },
      { role: 'B', english: "This one is very popular — genuine leather, fits a 15-inch laptop, and it's currently 20% off.", chinese: "这款非常受欢迎——真皮的，可以放15英寸笔记本，目前打八折。" },
      { role: 'A', english: "Lovely. Do you have it in black? And what's the return policy if it doesn't work out?", chinese: "不错。有黑色的吗？如果不合适的话，退货政策是什么？" },
      { role: 'B', english: "Yes, we have black in stock. Returns are accepted within 30 days with a receipt — no questions asked.", chinese: "是的，我们有黑色现货。凭收据30天内无条件退货。" },
    ]
  },
  {
    id: 'emergency',
    name: '紧急',
    icon: '🆘',
    description: '求助、报警、就医、遗失证件，紧急情况冷静应对',
    phrases: [
      { english: "Help! Call the police!", chinese: "救命！快叫警察！", phonetic: "/help! kɔːl ðə pəˈliːs/" },
      { english: "I need to see a doctor urgently.", chinese: "我需要紧急看医生。", phonetic: "/aɪ niːd tə siː ə ˈdɒktər ˈɜːrdʒəntli/" },
      { english: "Please call an ambulance.", chinese: "请叫救护车。", phonetic: "/pliːz kɔːl ən ˈæmbjʊləns/" },
      { english: "I've lost my passport.", chinese: "我的护照丢了。", phonetic: "/aɪv lɒst maɪ ˈpɑːspɔːrt/" },
      { english: "My wallet has been stolen.", chinese: "我的钱包被偷了。", phonetic: "/maɪ ˈwɒlɪt hæz bɪn ˈstoʊlən/" },
      { english: "Where is the nearest hospital?", chinese: "最近的医院在哪里？", phonetic: "/wer ɪz ðə ˈnɪərɪst ˈhɒspɪtl/" },
      { english: "I have a severe allergy reaction.", chinese: "我有严重的过敏反应。", phonetic: "/aɪ hæv ə sɪˈvɪər əˈlɜːrdʒi riˈækʃn/" },
      { english: "Can you call my embassy, please?", chinese: "你能帮我联系我的大使馆吗？", phonetic: "/kæn juː kɔːl maɪ ˈembəsi, pliːz/" },
      { english: "I need to make an emergency call.", chinese: "我需要打一个紧急电话。", phonetic: "/aɪ niːd tə meɪk ən ɪˈmɜːrdʒənsi kɔːl/" },
      { english: "Please don't move the injured person.", chinese: "请不要移动受伤的人。", phonetic: "/pliːz dɒnt muːv ðə ˈɪndʒərd ˈpɜːrsn/" },
      { english: "I'm having chest pains.", chinese: "我胸口疼。", phonetic: "/aɪm ˈhævɪŋ tʃest peɪnz/" },
      { english: "Do you speak Chinese? I need an interpreter.", chinese: "你会说中文吗？我需要一名翻译。", phonetic: "/duː juː spiːk tʃaɪˈniːz? aɪ niːd ən ɪnˈtɜːrprɪtər/" },
      { english: "Please contact my travel insurance company.", chinese: "请帮我联系旅行保险公司。", phonetic: "/pliːz ˈkɒntækt maɪ ˈtrævl ɪnˈʃʊərəns ˈkʌmpəni/" },
    ],
    dialogue: [
      { role: 'A', english: "Excuse me, officer. I need help — my bag was just snatched.", chinese: "不好意思，警察先生。我需要帮助——我的包刚刚被抢了。" },
      { role: 'B', english: "I'm sorry to hear that. Are you hurt? Let's get you to the station to file a report.", chinese: "很遗憾听到这个消息。您受伤了吗？让我们去警察局做一份报告。" },
      { role: 'A', english: "I'm okay, just shaken. The bag had my passport and credit cards inside.", chinese: "我没事，只是有点惊吓。包里有我的护照和信用卡。" },
      { role: 'B', english: "Understood. You'll need to contact your country's embassy for passport replacement.", chinese: "明白了。您需要联系您国家的大使馆补办护照。" },
      { role: 'A', english: "Do you have the contact number for the Chinese Embassy?", chinese: "您有中国大使馆的联系电话吗？" },
      { role: 'B', english: "Yes, I'll look that up for you. In the meantime, contact your bank to freeze your cards.", chinese: "有的，我来查一下。同时，请联系您的银行冻结您的卡。" },
    ]
  },
  {
    id: 'socializing',
    name: '寒暄',
    icon: '💬',
    description: '自我介绍、闲聊、寻求推荐，开口不再尴尬',
    phrases: [
      { english: "Hi, I'm visiting from China. This is my first time here.", chinese: "你好，我从中国来旅游。这是我第一次来这里。", phonetic: "/haɪ, aɪm ˈvɪzɪtɪŋ frəm tʃaɪnə. ðɪs ɪz maɪ fɜːrst taɪm hɪər/" },
      { english: "What a beautiful city! Do you live here?", chinese: "真是个漂亮的城市！你住在这里吗？", phonetic: "/wɒt ə ˈbjuːtɪfl ˈsɪti! duː juː lɪv hɪər/" },
      { english: "Could you recommend a must-visit local spot?", chinese: "你能推荐一个必去的当地景点吗？", phonetic: "/kʊd juː ˌrekəˈmend ə mʌst-ˈvɪzɪt ˈloʊkl spɒt/" },
      { english: "What's the local specialty food here?", chinese: "这里有什么特色美食？", phonetic: "/wɒts ðə ˈloʊkl ˈspeʃlti fuːd hɪər/" },
      { english: "Nice weather today, isn't it?", chinese: "今天天气真好，不是吗？", phonetic: "/naɪs ˈweðər təˈdeɪ, ɪznt ɪt/" },
      { english: "Do you mind if I join you?", chinese: "你介意我加入你们吗？", phonetic: "/duː juː maɪnd ɪf aɪ dʒɔɪn juː/" },
      { english: "What do you do for a living?", chinese: "你是做什么工作的？", phonetic: "/wɒt duː juː duː fɔːr ə ˈlɪvɪŋ/" },
      { english: "I work in the tech industry — specifically AI.", chinese: "我在科技行业工作——具体来说是AI。", phonetic: "/aɪ wɜːrk ɪn ðə tek ˈɪndəstri — spəˈsɪfɪkli eɪˈaɪ/" },
      { english: "How long have you been living here?", chinese: "你在这里住多久了？", phonetic: "/haʊ lɒŋ hæv juː bɪn ˈlɪvɪŋ hɪər/" },
      { english: "Is there anything I should know as a first-time visitor?", chinese: "作为第一次来的游客，有什么我应该知道的吗？", phonetic: "/ɪz ðer ˈeniθɪŋ aɪ ʃʊd nəʊ æz ə fɜːrst-taɪm ˈvɪzɪtər/" },
      { english: "It was really nice meeting you!", chinese: "很高兴认识你！", phonetic: "/ɪt wɒz ˈrɪəli naɪs ˈmiːtɪŋ juː/" },
      { english: "Could I get your contact info? I'd love to stay in touch.", chinese: "我能要你的联系方式吗？我想保持联系。", phonetic: "/kʊd aɪ ɡet jɔːr ˈkɒntækt ˈɪnfəʊ? aɪd lʌv tə steɪ ɪn tʌtʃ/" },
      { english: "What's the best way to experience the local culture?", chinese: "体验当地文化的最好方式是什么？", phonetic: "/wɒts ðə best weɪ tə ɪkˈspɪəriəns ðə ˈloʊkl ˈkʌltʃər/" },
    ],
    dialogue: [
      { role: 'A', english: "Excuse me, do you know if this café is any good? I'm looking for a quiet place to work.", chinese: "不好意思，你知道这家咖啡馆怎么样吗？我在找一个安静的地方工作。" },
      { role: 'B', english: "Oh, it's fantastic! Best flat white in the neighborhood. Are you visiting?", chinese: "哦，很棒！这附近最好的拿铁。你是来旅游的吗？" },
      { role: 'A', english: "Yes, from Beijing. I'm here for a week on a mix of work and tourism.", chinese: "是的，从北京来的。我在这里待一周，工作和旅游结合。" },
      { role: 'B', english: "Oh interesting — what kind of work do you do, if you don't mind me asking?", chinese: "哦，挺有意思的——如果你不介意我问的话，你做什么工作？" },
      { role: 'A', english: "I work in AI — building language models. What about you?", chinese: "我从事AI工作——构建语言模型。你呢？" },
      { role: 'B', english: "I'm a teacher, but I'm fascinated by AI. You must have some great stories!", chinese: "我是一名老师，但我对AI很着迷。你一定有很多有趣的经历！" },
      { role: 'A', english: "Plenty! Hey, would you recommend any hidden gems for dinner tonight?", chinese: "多着呢！嘿，你能推荐今晚吃饭的隐藏好去处吗？" },
      { role: 'B', english: "Absolutely — there's a tiny tapas bar two blocks east. Tell them Marco sent you!", chinese: "当然——往东两个街区有一家小小的西班牙小吃吧。告诉他们是Marco介绍的！" },
    ]
  },
]
