<template>
  <div class="p-8" style="color:#F1F5F9;">
    <!-- SCENE SELECT -->
    <template v-if="!activeMode">
      <div class="mb-6">
        <h1 class="text-2xl font-bold mb-1" style="font-family:'Sora',sans-serif;">口语练习</h1>
        <p class="text-sm" style="color:#64748B;">选择一种练习模式，开口说英语。</p>
      </div>

      <!-- Mode tabs -->
      <div class="flex gap-3 mb-8">
        <button @click="mode = 'dialogue'"
                class="px-5 py-2.5 rounded-xl text-sm font-semibold transition-all"
                :style="mode === 'dialogue' ? 'background:#3B82F6; color:white;' : 'background:#1E293B; color:#94A3B8; border:1px solid #334155;'">
          🗣️ 场景对话
        </button>
        <button @click="mode = 'shadowing'"
                class="px-5 py-2.5 rounded-xl text-sm font-semibold transition-all"
                :style="mode === 'shadowing' ? 'background:#10B981; color:white;' : 'background:#1E293B; color:#94A3B8; border:1px solid #334155;'">
          🎯 跟读练习
        </button>
      </div>

      <!-- Dialogue scenario grid -->
      <div v-if="mode === 'dialogue'" class="grid grid-cols-3 gap-4">
        <div v-for="sc in scenarios" :key="sc.id"
             @click="startDialogue(sc.id)"
             class="rounded-2xl p-5 cursor-pointer transition-all duration-200 hover:scale-[1.02] hover:border-blue-500/40"
             style="background:#1E293B; border:1px solid #334155;">
          <div class="text-3xl mb-3">{{ sc.icon }}</div>
          <div class="font-semibold mb-1" style="font-family:'Sora',sans-serif;">{{ sc.name }}</div>
          <div class="text-xs mb-3" style="color:#64748B;">{{ sc.description }}</div>
          <div class="flex items-center justify-between">
            <span class="text-xs px-2 py-0.5 rounded-full" :style="levelStyle(sc.level)">{{ sc.level }}</span>
            <span class="text-xs" style="color:#475569;">{{ sc.dialogue.filter(d => d.role === 'ai').length }} 轮对话</span>
          </div>
        </div>
      </div>

      <!-- Shadowing mode: sentence list -->
      <div v-if="mode === 'shadowing'" class="space-y-4">
        <div v-for="(sc, i) in shadowTexts" :key="i"
             class="rounded-2xl p-5 cursor-pointer transition-all hover:border-green-500/40"
             style="background:#1E293B; border:1px solid #334155;"
             @click="startShadowing(i)">
          <div class="text-sm font-semibold mb-2" style="color:#F1F5F9;">{{ sc.title }}</div>
          <div class="text-sm italic" style="color:#94A3B8;">{{ sc.text }}</div>
          <div class="mt-3 text-xs" style="color:#10B981;">点击开始跟读 →</div>
        </div>
      </div>
    </template>

    <!-- DIALOGUE MODE -->
    <template v-else-if="activeMode === 'dialogue' && currentScenario">
      <div class="flex items-center gap-3 mb-6">
        <button @click="exitDialogue" class="text-sm" style="color:#3B82F6;">← 返回</button>
        <span class="text-lg">{{ currentScenario.icon }}</span>
        <h2 class="text-lg font-bold" style="font-family:'Sora',sans-serif;">{{ currentScenario.name }}</h2>
        <span class="text-xs px-2 py-0.5 rounded-full ml-auto" :style="levelStyle(currentScenario.level)">{{ currentScenario.level }}</span>
      </div>

      <!-- Background description -->
      <div class="rounded-xl p-4 mb-6" style="background:#1A2744; border:1px solid #1E3A5F;">
        <div class="text-xs mb-1" style="color:#64748B;">场景背景</div>
        <div class="text-sm" style="color:#94A3B8;">{{ currentScenario.description }}</div>
      </div>

      <!-- Completed view -->
      <div v-if="dialogueComplete" class="rounded-2xl p-8 text-center" style="background:#1E293B; border:1px solid #334155;">
        <div class="text-5xl mb-4">🎉</div>
        <div class="text-xl font-bold mb-2" style="font-family:'Sora',sans-serif;">对话完成！</div>
        <div class="text-sm mb-6" style="color:#94A3B8;">你完成了 {{ completedTurns }} 轮对话练习</div>
        <div class="text-left rounded-xl p-4 mb-6" style="background:#0F172A;">
          <div class="text-sm font-semibold mb-3" style="color:#F59E0B;">对话回顾</div>
          <div v-for="(msg, i) in conversationLog" :key="i" class="mb-2">
            <span class="text-xs font-semibold" :style="msg.role === 'ai' ? 'color:#3B82F6;' : 'color:#10B981;'">
              {{ msg.role === 'ai' ? '🤖 AI' : '🙋 你' }}：
            </span>
            <span class="text-sm" style="color:#94A3B8;">{{ msg.text }}</span>
          </div>
        </div>
        <button @click="restartDialogue"
                class="px-6 py-2.5 rounded-xl text-sm font-semibold"
                style="background:linear-gradient(135deg,#3B82F6,#10B981); color:white;">
          再练一次
        </button>
      </div>

      <!-- Active dialogue -->
      <div v-else>
        <!-- Chat bubbles -->
        <div class="space-y-4 mb-6 max-h-[400px] overflow-y-auto pr-2" ref="chatContainer">
          <div v-for="(msg, i) in conversationLog" :key="i"
               class="flex gap-3"
               :class="msg.role === 'user' ? 'flex-row-reverse' : ''">
            <div class="w-8 h-8 rounded-full flex items-center justify-center text-sm shrink-0"
                 :style="msg.role === 'ai' ? 'background:#1A2744; color:#3B82F6;' : 'background:#1A3A2A; color:#10B981;'">
              {{ msg.role === 'ai' ? '🤖' : '🙋' }}
            </div>
            <div class="max-w-[65%] rounded-2xl px-4 py-3"
                 :style="msg.role === 'ai'
                   ? 'background:#1E293B; border:1px solid #334155;'
                   : 'background:#1A3A2A; border:1px solid #166534;'">
              <div class="text-sm" style="color:#F1F5F9;">{{ msg.text }}</div>
              <div v-if="msg.role === 'ai'" class="mt-1">
                <button @click="speak(msg.text)" class="text-xs" style="color:#3B82F6;">🔊 播放</button>
              </div>
            </div>
          </div>

          <!-- Typing indicator -->
          <div v-if="aiTyping" class="flex gap-3">
            <div class="w-8 h-8 rounded-full flex items-center justify-center text-sm" style="background:#1A2744;">🤖</div>
            <div class="rounded-2xl px-4 py-3 flex gap-1 items-center" style="background:#1E293B; border:1px solid #334155;">
              <span v-for="n in 3" :key="n" class="w-2 h-2 rounded-full pulse-dot"
                    :style="`background:#3B82F6; animation-delay:${(n-1)*0.2}s;`"></span>
            </div>
          </div>
        </div>

        <!-- Hint for user -->
        <div v-if="waitingForUser && currentUserHint" class="rounded-xl p-3 mb-4" style="background:#1A3A2A; border:1px solid #166634;">
          <div class="text-xs mb-1" style="color:#64748B;">💡 提示</div>
          <div class="text-sm" style="color:#10B981;">{{ currentUserHint }}</div>
        </div>

        <!-- User recognized text input area -->
        <div v-if="waitingForUser" class="rounded-xl p-3 mb-4" style="background:#1E293B; border:1px solid #334155;">
          <div class="text-xs mb-2" style="color:#64748B;">识别结果</div>
          <div class="text-sm min-h-[32px]" style="color:#F1F5F9;">{{ recognizedText || '...' }}</div>
        </div>

        <!-- Controls -->
        <div v-if="waitingForUser" class="flex gap-3">
          <button @click="toggleRecording"
                  class="flex-1 py-3 rounded-xl font-semibold text-sm transition-all flex items-center justify-center gap-2"
                  :style="isRecording
                    ? 'background:#EF4444; color:white;'
                    : 'background:linear-gradient(135deg,#3B82F6,#10B981); color:white;'">
            <span class="text-lg">{{ isRecording ? '⏹' : '🎤' }}</span>
            {{ isRecording ? '停止录音' : '开始说话' }}
          </button>
          <button v-if="recognizedText" @click="submitUserSpeech"
                  class="px-6 py-3 rounded-xl font-semibold text-sm"
                  style="background:#1E293B; color:#10B981; border:1px solid #166534;">
            确认发送 →
          </button>
          <button v-if="!recognizedText" @click="skipUserTurn"
                  class="px-4 py-3 rounded-xl text-sm"
                  style="background:#1E293B; color:#475569; border:1px solid #334155;">
            跳过
          </button>
        </div>
      </div>
    </template>

    <!-- SHADOWING MODE -->
    <template v-else-if="activeMode === 'shadowing'">
      <div class="flex items-center gap-3 mb-6">
        <button @click="exitShadowing" class="text-sm" style="color:#3B82F6;">← 返回</button>
        <h2 class="text-lg font-bold" style="font-family:'Sora',sans-serif;">跟读练习：{{ shadowTexts[shadowingIndex]?.title }}</h2>
      </div>

      <div class="rounded-2xl p-6 mb-6" style="background:#1E293B; border:1px solid #334155;">
        <div class="text-base leading-relaxed mb-6" style="color:#F1F5F9; font-family:'Sora',sans-serif; line-height:2;">
          <span v-for="(word, i) in shadowWords" :key="i"
                class="mr-1 px-0.5 rounded transition-all"
                :style="shadowResult.length > 0 ? getWordStyle(i) : ''">
            {{ word }}
          </span>
        </div>

        <div class="flex gap-3 mb-4">
          <button @click="playShadowTTS"
                  class="px-5 py-2.5 rounded-xl text-sm font-semibold"
                  style="background:#0F172A; color:#3B82F6; border:1px solid #1E3A5F;">
            🔊 听范读
          </button>
          <button @click="startShadowRecording"
                  class="px-5 py-2.5 rounded-xl text-sm font-semibold transition-all"
                  :style="shadowRecording
                    ? 'background:#EF4444; color:white;'
                    : 'background:linear-gradient(135deg,#3B82F6,#10B981); color:white;'">
            {{ shadowRecording ? '⏹ 停止' : '🎤 跟读' }}
          </button>
          <button v-if="shadowResult.length > 0" @click="resetShadow"
                  class="px-5 py-2.5 rounded-xl text-sm"
                  style="background:#1E293B; color:#94A3B8; border:1px solid #334155;">
            重置
          </button>
        </div>

        <!-- Shadow result stats -->
        <div v-if="shadowResult.length > 0" class="rounded-xl p-4" style="background:#0F172A;">
          <div class="flex gap-6">
            <div>
              <div class="text-2xl font-bold" style="color:#10B981; font-family:'Sora',sans-serif;">{{ shadowScore }}%</div>
              <div class="text-xs" style="color:#64748B;">准确率</div>
            </div>
            <div>
              <div class="text-2xl font-bold" style="color:#3B82F6; font-family:'Sora',sans-serif;">{{ shadowMatchCount }}</div>
              <div class="text-xs" style="color:#64748B;">正确单词</div>
            </div>
            <div>
              <div class="text-2xl font-bold" style="color:#F59E0B; font-family:'Sora',sans-serif;">{{ shadowWords.length }}</div>
              <div class="text-xs" style="color:#64748B;">总单词数</div>
            </div>
          </div>
        </div>
      </div>

      <!-- Recognized shadow text -->
      <div v-if="shadowRecognized" class="rounded-xl p-4" style="background:#1E293B; border:1px solid #334155;">
        <div class="text-xs mb-2" style="color:#64748B;">你说的：</div>
        <div class="text-sm" style="color:#94A3B8;">{{ shadowRecognized }}</div>
      </div>
    </template>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, nextTick, onUnmounted } from 'vue'
import { speakingScenarios } from '@/data/speakingScenarios'
import { speak as ttsSpeak } from '@/utils/tts'
import { useLearningStore } from '@/stores/learning'

const store = useLearningStore()
const scenarios = speakingScenarios
const mode = ref<'dialogue' | 'shadowing'>('dialogue')
const activeMode = ref<null | 'dialogue' | 'shadowing'>(null)

// --- Dialogue state ---
const activeScenarioId = ref<string | null>(null)
const conversationLog = ref<{ role: 'ai' | 'user'; text: string }[]>([])
const dialogueTurnIndex = ref(0)
const waitingForUser = ref(false)
const aiTyping = ref(false)
const isRecording = ref(false)
const recognizedText = ref('')
const dialogueComplete = ref(false)
const completedTurns = ref(0)
const chatContainer = ref<HTMLElement | null>(null)

// eslint-disable-next-line @typescript-eslint/no-explicit-any
let recognition: any = null

const currentScenario = computed(() => scenarios.find(s => s.id === activeScenarioId.value) ?? null)

const currentUserHint = computed((): string => {
  const sc = currentScenario.value
  if (!sc) return ''
  const turns = sc.dialogue
  const nextUserTurn = turns.find((t, idx) => t.role === 'user' && idx >= dialogueTurnIndex.value)
  return nextUserTurn?.hint ?? ''
})

function levelStyle(level: string): string {
  if (level === '初级') return 'background:#1A3A2A; color:#10B981;'
  if (level === '中级') return 'background:#3A2A1A; color:#F59E0B;'
  return 'background:#2A1A44; color:#A78BFA;'
}

function startDialogue(id: string) {
  activeScenarioId.value = id
  activeMode.value = 'dialogue'
  conversationLog.value = []
  dialogueTurnIndex.value = 0
  waitingForUser.value = false
  dialogueComplete.value = false
  completedTurns.value = 0
  recognizedText.value = ''
  setTimeout(() => advanceDialogue(), 300)
}

function advanceDialogue() {
  const sc = currentScenario.value
  if (!sc) return
  const turns = sc.dialogue

  if (dialogueTurnIndex.value >= turns.length) {
    dialogueComplete.value = true
    store.setSpeakingTask(true)
    return
  }

  const turn = turns[dialogueTurnIndex.value]
  if (!turn) return

  if (turn.role === 'ai') {
    aiTyping.value = true
    setTimeout(() => {
      aiTyping.value = false
      conversationLog.value.push({ role: 'ai', text: turn.text })
      speak(turn.text)
      dialogueTurnIndex.value++
      scrollChat()
      const next = sc.dialogue[dialogueTurnIndex.value]
      if (next && next.role === 'user') {
        waitingForUser.value = true
        recognizedText.value = ''
      } else if (dialogueTurnIndex.value < turns.length) {
        setTimeout(() => advanceDialogue(), 1000)
      } else {
        dialogueComplete.value = true
        store.setSpeakingTask(true)
      }
    }, 800)
  }
}

function toggleRecording() {
  if (isRecording.value) {
    stopRecording()
  } else {
    startRecording()
  }
}

function startRecording() {
  const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition
  if (!SpeechRecognition) {
    alert('您的浏览器不支持语音识别，请使用 Chrome。')
    return
  }
  recognition = new SpeechRecognition()
  recognition.lang = 'en-US'
  recognition.continuous = false
  recognition.interimResults = true
  recognition.onresult = (e: any) => {
    const transcript = Array.from(e.results as SpeechRecognitionResultList)
      .map((r: SpeechRecognitionResult) => r[0]?.transcript ?? '')
      .join('')
    recognizedText.value = transcript
  }
  recognition.onend = () => {
    isRecording.value = false
  }
  recognition.start()
  isRecording.value = true
}

function stopRecording() {
  if (recognition) recognition.stop()
  isRecording.value = false
}

function submitUserSpeech() {
  const sc = currentScenario.value
  if (!sc) return
  const turns = sc.dialogue
  const userTurn = turns[dialogueTurnIndex.value]
  const hintText = userTurn?.hint ?? ''
  const text = recognizedText.value || (hintText.replace(/^你可以说：/, '').split('/')[0] ?? '').trim() || '...'
  conversationLog.value.push({ role: 'user', text })
  completedTurns.value++
  dialogueTurnIndex.value++
  waitingForUser.value = false
  recognizedText.value = ''
  scrollChat()
  setTimeout(() => advanceDialogue(), 500)
}

function skipUserTurn() {
  const sc = currentScenario.value
  if (!sc) return
  const turns = sc.dialogue
  const userTurn = turns[dialogueTurnIndex.value]
  const hintText = userTurn?.hint ?? ''
  const text = (hintText.replace(/^你可以说：/, '').split('/')[0] ?? '').trim() || '(跳过)'
  conversationLog.value.push({ role: 'user', text })
  completedTurns.value++
  dialogueTurnIndex.value++
  waitingForUser.value = false
  recognizedText.value = ''
  scrollChat()
  setTimeout(() => advanceDialogue(), 500)
}

function restartDialogue() {
  if (activeScenarioId.value) startDialogue(activeScenarioId.value)
}

function exitDialogue() {
  if (recognition) recognition.stop()
  activeMode.value = null
  activeScenarioId.value = null
}

function scrollChat() {
  nextTick(() => {
    if (chatContainer.value) {
      chatContainer.value.scrollTop = chatContainer.value.scrollHeight
    }
  })
}

// --- Shadowing state ---
const shadowingIndex = ref(0)
const shadowRecording = ref(false)
const shadowRecognized = ref('')
const shadowResult = ref<boolean[]>([])
// eslint-disable-next-line @typescript-eslint/no-explicit-any
let shadowRecognition: any = null

const shadowTexts = [
  { title: '机场问路', text: "Excuse me, could you tell me where the departure gate for flight BA286 is? I think I might be in the wrong terminal." },
  { title: '酒店交流', text: "Good morning! I'd like to check out today. Could you please prepare my bill? I also need a receipt for my company's expense report." },
  { title: '餐厅点餐', text: "I'd like to order the grilled salmon with a side salad instead of fries. Could you also tell me if the dressing contains any dairy? I'm lactose intolerant." },
  { title: 'AI技术介绍', text: "Large language models use transformer architecture and are trained on massive datasets using self-supervised learning. The attention mechanism allows them to understand context across long sequences." },
  { title: '自我介绍', text: "Hi, I'm Wei. I work as a product manager at a tech company in Beijing. I specialize in AI products and I'm particularly interested in how large language models can transform enterprise workflows." },
]

const shadowWords = computed((): string[] => {
  const entry = shadowTexts[shadowingIndex.value]
  if (!entry) return []
  return entry.text.split(/\s+/).filter(Boolean)
})

const shadowMatchCount = computed((): number => shadowResult.value.filter(Boolean).length)

const shadowScore = computed((): number => {
  const total = shadowWords.value.length
  if (!total) return 0
  return Math.round(shadowMatchCount.value / total * 100)
})

function getWordStyle(i: number): string {
  if (i >= shadowResult.value.length) return ''
  return shadowResult.value[i]
    ? 'background:rgba(16,185,129,0.2); color:#10B981;'
    : 'background:rgba(239,68,68,0.2); color:#EF4444;'
}

function startShadowing(i: number) {
  shadowingIndex.value = i
  activeMode.value = 'shadowing'
  shadowRecognized.value = ''
  shadowResult.value = []
}

function exitShadowing() {
  if (shadowRecognition) shadowRecognition.stop()
  activeMode.value = null
}

function playShadowTTS() {
  const entry = shadowTexts[shadowingIndex.value]
  if (entry) ttsSpeak(entry.text, 0.85)
}

function startShadowRecording() {
  if (shadowRecording.value) {
    if (shadowRecognition) shadowRecognition.stop()
    shadowRecording.value = false
    return
  }
  const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition
  if (!SpeechRecognition) {
    alert('您的浏览器不支持语音识别，请使用 Chrome。')
    return
  }
  shadowRecognition = new SpeechRecognition()
  shadowRecognition.lang = 'en-US'
  shadowRecognition.continuous = false
  shadowRecognition.interimResults = false
  shadowRecognition.onresult = (e: any) => {
    const transcript = (e.results[0] as SpeechRecognitionResult)[0]?.transcript ?? ''
    shadowRecognized.value = transcript
    compareTexts(transcript)
  }
  shadowRecognition.onend = () => {
    shadowRecording.value = false
  }
  shadowRecognition.start()
  shadowRecording.value = true
}

function compareTexts(spoken: string) {
  const normalize = (s: string) => s.toLowerCase().replace(/[^a-z\s]/g, '').trim()
  const original = shadowWords.value.map(normalize)
  const spokenWords = normalize(spoken).split(/\s+/)
  shadowResult.value = original.map((ow, i) => {
    const sw = spokenWords[i]
    if (!sw) return false
    return sw === ow || levenshtein(sw, ow) <= 1
  })
}

function levenshtein(a: string, b: string): number {
  const m = a.length
  const n = b.length
  const dp: number[][] = Array.from({ length: m + 1 }, (_v, i) => {
    const row = new Array<number>(n + 1).fill(0)
    row[0] = i
    return row
  })
  for (let j = 0; j <= n; j++) dp[0]![j] = j
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const prev = dp[i - 1]![j - 1]!
      const top = dp[i - 1]![j]!
      const left = dp[i]![j - 1]!
      dp[i]![j] = a[i - 1] === b[j - 1] ? prev : 1 + Math.min(top, left, prev)
    }
  }
  return dp[m]![n]!
}

function resetShadow() {
  shadowRecognized.value = ''
  shadowResult.value = []
}

function speak(text: string) {
  ttsSpeak(text)
}

onUnmounted(() => {
  if (recognition) recognition.stop()
  if (shadowRecognition) shadowRecognition.stop()
})
</script>

<style scoped>
@keyframes pulse {
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.8; transform: scale(0.98); }
}
</style>
