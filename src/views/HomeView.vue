<template>
  <div class="p-8" style="color:#F1F5F9;">
    <!-- Header -->
    <div class="mb-8">
      <div class="text-3xl font-bold mb-1" style="font-family:'Sora',sans-serif;">
        早安，学习者 👋
      </div>
      <div class="text-sm" style="color:#64748B;">{{ todayLabel }} &nbsp;·&nbsp; 今天也要加油！</div>
    </div>

    <!-- Top row: streak + calendar -->
    <div class="grid grid-cols-2 gap-6 mb-6">
      <!-- Streak card -->
      <div class="rounded-2xl p-6" style="background:#1E293B; border:1px solid #334155;">
        <div class="flex items-center gap-4 mb-5">
          <div class="text-5xl">🔥</div>
          <div>
            <div class="text-4xl font-bold" style="color:#F59E0B; font-family:'Sora',sans-serif;">{{ streak }}</div>
            <div class="text-sm" style="color:#94A3B8;">天连续打卡</div>
          </div>
        </div>
        <button
          @click="handleCheckin"
          :disabled="isCheckedInToday"
          class="w-full py-2.5 rounded-xl text-sm font-semibold transition-all duration-200"
          :style="isCheckedInToday
            ? 'background:#1A3A2A; color:#10B981; cursor:default; border:1px solid #166534;'
            : 'background:linear-gradient(135deg,#3B82F6,#10B981); color:white; cursor:pointer; border:none;'"
        >
          {{ isCheckedInToday ? '✅ 今日已打卡' : '📍 立即打卡' }}
        </button>
      </div>

      <!-- Calendar card -->
      <div class="rounded-2xl p-6" style="background:#1E293B; border:1px solid #334155;">
        <div class="text-sm font-semibold mb-4" style="color:#94A3B8;">本月打卡日历</div>
        <div class="grid grid-cols-7 gap-1">
          <div v-for="d in calendarDays" :key="d.day"
               class="w-7 h-7 rounded-md flex items-center justify-center text-xs transition-all"
               :style="d.checked
                 ? 'background:linear-gradient(135deg,#3B82F6,#10B981); color:white; font-weight:600;'
                 : d.isToday
                   ? 'background:#1E3A5F; color:#60A5FA; font-weight:600; border:1px solid #3B82F6;'
                   : d.empty
                     ? ''
                     : 'background:#0F172A; color:#475569;'">
            {{ d.empty ? '' : d.day }}
          </div>
        </div>
      </div>
    </div>

    <!-- Today tasks -->
    <div class="rounded-2xl p-6 mb-6" style="background:#1E293B; border:1px solid #334155;">
      <div class="flex items-center justify-between mb-4">
        <div class="font-semibold" style="font-family:'Sora',sans-serif;">今日任务</div>
        <div class="text-sm" style="color:#94A3B8;">{{ progress.done }}/{{ progress.total }} 完成</div>
      </div>
      <!-- Progress bar -->
      <div class="h-2 rounded-full mb-5" style="background:#0F172A;">
        <div class="h-2 rounded-full transition-all duration-500"
             :style="`width:${progress.percent}%; background:linear-gradient(90deg,#3B82F6,#10B981);`"></div>
      </div>
      <div class="grid grid-cols-3 gap-4">
        <!-- Words -->
        <div class="rounded-xl p-4" style="background:#0F172A;">
          <div class="text-2xl mb-2">📖</div>
          <div class="text-sm font-semibold mb-3" style="color:#F1F5F9;">单词练习</div>
          <div class="space-y-2">
            <div v-for="(done, i) in todayTasks.words" :key="i"
                 class="flex items-center gap-2 cursor-pointer group"
                 @click="store.setWordTask(i, !done)">
              <div class="w-5 h-5 rounded flex items-center justify-center transition-all text-xs"
                   :style="done ? 'background:#10B981; color:white;' : 'background:#1E293B; border:1px solid #334155; color:#475569;'">
                {{ done ? '✓' : '' }}
              </div>
              <span class="text-xs" :style="done ? 'color:#10B981;text-decoration:line-through;' : 'color:#94A3B8;'">
                单词 {{ i + 1 }}
              </span>
            </div>
          </div>
        </div>
        <!-- Sentences -->
        <div class="rounded-xl p-4" style="background:#0F172A;">
          <div class="text-2xl mb-2">💬</div>
          <div class="text-sm font-semibold mb-3" style="color:#F1F5F9;">句子练习</div>
          <div class="space-y-2">
            <div v-for="(done, i) in todayTasks.sentences" :key="i"
                 class="flex items-center gap-2 cursor-pointer"
                 @click="store.setSentenceTask(i, !done)">
              <div class="w-5 h-5 rounded flex items-center justify-center transition-all text-xs"
                   :style="done ? 'background:#10B981; color:white;' : 'background:#1E293B; border:1px solid #334155; color:#475569;'">
                {{ done ? '✓' : '' }}
              </div>
              <span class="text-xs" :style="done ? 'color:#10B981;text-decoration:line-through;' : 'color:#94A3B8;'">
                句子 {{ i + 1 }}
              </span>
            </div>
          </div>
        </div>
        <!-- Speaking -->
        <div class="rounded-xl p-4" style="background:#0F172A;">
          <div class="text-2xl mb-2">🎤</div>
          <div class="text-sm font-semibold mb-3" style="color:#F1F5F9;">口语练习</div>
          <div class="flex items-center gap-2 cursor-pointer"
               @click="store.setSpeakingTask(!todayTasks.speaking)">
            <div class="w-5 h-5 rounded flex items-center justify-center transition-all text-xs"
                 :style="todayTasks.speaking ? 'background:#10B981; color:white;' : 'background:#1E293B; border:1px solid #334155; color:#475569;'">
              {{ todayTasks.speaking ? '✓' : '' }}
            </div>
            <span class="text-xs" :style="todayTasks.speaking ? 'color:#10B981;text-decoration:line-through;' : 'color:#94A3B8;'">
              完成一次对话
            </span>
          </div>
        </div>
      </div>
    </div>

    <!-- Quick entry + weekly progress -->
    <div class="grid grid-cols-3 gap-6">
      <!-- Quick entries (takes 2 cols) -->
      <div class="col-span-2 grid grid-cols-2 gap-4">
        <RouterLink v-for="entry in quickEntries" :key="entry.to" :to="entry.to"
          class="rounded-2xl p-5 transition-all duration-200 hover:scale-[1.02] cursor-pointer block"
          :style="`background:${entry.bg}; border:1px solid ${entry.border};`">
          <div class="text-3xl mb-3">{{ entry.icon }}</div>
          <div class="font-semibold text-sm mb-1" style="color:#F1F5F9; font-family:'Sora',sans-serif;">{{ entry.title }}</div>
          <div class="text-xs" style="color:#94A3B8;">{{ entry.desc }}</div>
        </RouterLink>
      </div>

      <!-- Weekly progress ring -->
      <div class="rounded-2xl p-6 flex flex-col items-center justify-center"
           style="background:#1E293B; border:1px solid #334155;">
        <div class="text-sm font-semibold mb-4" style="color:#94A3B8; font-family:'Sora',sans-serif;">本周完成率</div>
        <svg width="100" height="100" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="42" fill="none" stroke="#0F172A" stroke-width="10"/>
          <circle cx="50" cy="50" r="42" fill="none"
                  :stroke="weekProgress.percent > 0 ? 'url(#grad)' : '#0F172A'"
                  stroke-width="10"
                  stroke-linecap="round"
                  stroke-dasharray="264"
                  :stroke-dashoffset="264 - (264 * weekProgress.percent / 100)"
                  transform="rotate(-90 50 50)"
                  style="transition:stroke-dashoffset 0.8s ease;"/>
          <defs>
            <linearGradient id="grad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stop-color="#3B82F6"/>
              <stop offset="100%" stop-color="#10B981"/>
            </linearGradient>
          </defs>
        </svg>
        <div class="text-3xl font-bold mt-1" style="color:#F1F5F9; font-family:'Sora',sans-serif; margin-top:-60px; position:relative; z-index:1;">
          {{ weekProgress.percent }}%
        </div>
        <div class="text-xs mt-16" style="color:#64748B;">{{ weekProgress.completed }}/7 天</div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useLearningStore } from '@/stores/learning'

const store = useLearningStore()
const streak = computed(() => store.streak)
const isCheckedInToday = computed(() => store.isCheckedInToday)
const todayTasks = computed(() => store.todayTasks)
const progress = computed(() => store.todayProgress)
const weekProgress = computed(() => store.weekProgress)

function handleCheckin() {
  store.checkin()
}

const now = new Date()
const todayLabel = now.toLocaleDateString('zh-CN', { year: 'numeric', month: 'long', day: 'numeric', weekday: 'long' })

// Calendar
const calendarDays = computed(() => {
  const year = now.getFullYear()
  const month = now.getMonth() + 1
  const checkedSet = store.getMonthCheckins(year, month)
  const firstDay = new Date(year, month - 1, 1).getDay()
  const daysInMonth = new Date(year, month, 0).getDate()
  const todayDate = now.getDate()
  const cells: { day: number; checked: boolean; isToday: boolean; empty: boolean }[] = []
  for (let i = 0; i < firstDay; i++) cells.push({ day: 0, checked: false, isToday: false, empty: true })
  for (let d = 1; d <= daysInMonth; d++) {
    cells.push({ day: d, checked: checkedSet.has(d), isToday: d === todayDate, empty: false })
  }
  return cells
})

const quickEntries = [
  { to: '/daily', icon: '📚', title: '每日积累', desc: '今日 5 词 + 3 句', bg: '#1A2744', border: '#1E3A5F' },
  { to: '/tech', icon: '🤖', title: 'AI科技英语', desc: '60+ 专业术语', bg: '#1A2744', border: '#1E3A5F' },
  { to: '/travel', icon: '🌍', title: '旅游英语', desc: '7 大场景快查', bg: '#1A2744', border: '#1E3A5F' },
  { to: '/speaking', icon: '🎤', title: '口语练习', desc: '10 个 AI 对话场景', bg: '#1A2744', border: '#1E3A5F' },
]
</script>
