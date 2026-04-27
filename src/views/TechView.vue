<template>
  <div class="p-8" style="color:#F1F5F9;">
    <!-- Header -->
    <div class="mb-6">
      <h1 class="text-2xl font-bold mb-1" style="font-family:'Sora',sans-serif;">AI & 科技英语</h1>
      <p class="text-sm" style="color:#64748B;">60+ 专业术语，覆盖大模型、提示词工程、AI产品、编程开发、科技新闻。</p>
    </div>

    <!-- Search + stats bar -->
    <div class="flex gap-4 mb-6 items-center">
      <div class="flex-1 relative">
        <span class="absolute left-3 top-1/2 -translate-y-1/2 text-sm" style="color:#64748B;">🔍</span>
        <input v-model="searchQuery"
               placeholder="搜索术语（中文/英文）..."
               class="w-full pl-9 pr-4 py-2.5 rounded-xl text-sm outline-none transition-all"
               style="background:#1E293B; border:1px solid #334155; color:#F1F5F9;"
               @focus="e => (e.target as HTMLElement).style.borderColor='#3B82F6'"
               @blur="e => (e.target as HTMLElement).style.borderColor='#334155'"/>
      </div>
      <div class="text-sm" style="color:#64748B;">{{ filteredTerms.length }} 条术语</div>
    </div>

    <div class="flex gap-6">
      <!-- Left sidebar categories -->
      <div class="w-[160px] shrink-0 space-y-1">
        <button v-for="cat in categories" :key="cat"
                @click="activeCategory = cat"
                class="w-full text-left px-3 py-2.5 rounded-xl text-sm transition-all duration-200"
                :style="activeCategory === cat
                  ? 'background:#1A2744; color:#3B82F6; border:1px solid #1E3A5F; font-weight:600;'
                  : 'background:transparent; color:#94A3B8; border:1px solid transparent;'">
          {{ catIcon(cat) }} {{ cat }}
        </button>
      </div>

      <!-- Term cards -->
      <div class="flex-1 space-y-4">
        <div v-if="filteredTerms.length === 0" class="text-center py-12" style="color:#475569;">
          没有找到相关术语
        </div>
        <div v-for="term in filteredTerms" :key="term.id"
             class="rounded-2xl p-5 transition-all duration-200 hover:border-blue-500/30"
             style="background:#1E293B; border:1px solid #334155;">
          <div class="flex items-start justify-between gap-4">
            <div class="flex-1">
              <div class="flex items-center gap-3 mb-2">
                <span class="text-xl font-bold" style="color:#F1F5F9; font-family:'Sora',sans-serif;">{{ term.term }}</span>
                <span class="text-xs px-2 py-0.5 rounded" style="color:#94A3B8; font-style:italic; background:#0F172A;">{{ term.partOfSpeech }}</span>
                <span class="text-xs px-2 py-0.5 rounded-full" :style="categoryStyle(term.category)">{{ term.category }}</span>
              </div>
              <div class="text-base font-semibold mb-2" style="color:#3B82F6;">{{ term.meaning }}</div>
              <div class="text-sm mb-3" style="color:#64748B;">{{ term.scenario }}</div>
              <div class="text-sm italic rounded-lg px-3 py-2" style="color:#94A3B8; background:#0F172A; border-left:3px solid #334155;">
                "{{ term.example }}"
              </div>
            </div>
            <div class="flex flex-col gap-2 shrink-0">
              <button @click="speak(term.term)"
                      class="px-3 py-1.5 rounded-lg text-xs transition-all whitespace-nowrap"
                      style="background:#0F172A; color:#3B82F6; border:1px solid #1E3A5F;">
                🔊 朗读
              </button>
              <button @click="store.toggleTermCollect(term.id)"
                      class="px-3 py-1.5 rounded-lg text-xs transition-all whitespace-nowrap"
                      :style="store.isTermCollected(term.id)
                        ? 'background:#F59E0B; color:black; font-weight:600;'
                        : 'background:#0F172A; color:#94A3B8; border:1px solid #334155;'">
                {{ store.isTermCollected(term.id) ? '⭐ 已收藏' : '☆ 收藏' }}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { techTerms } from '@/data/techTerms'
import { useLearningStore } from '@/stores/learning'
import { speak as ttsSpeak } from '@/utils/tts'

const store = useLearningStore()
const searchQuery = ref('')
const categories = ['全部', '大模型', '提示词工程', 'AI产品', '编程开发', '科技新闻']
const activeCategory = ref('全部')

const filteredTerms = computed(() => {
  let list = techTerms
  if (activeCategory.value !== '全部') {
    list = list.filter(t => t.category === activeCategory.value)
  }
  if (searchQuery.value.trim()) {
    const q = searchQuery.value.trim().toLowerCase()
    list = list.filter(t =>
      t.term.toLowerCase().includes(q) ||
      t.meaning.toLowerCase().includes(q) ||
      t.scenario.toLowerCase().includes(q)
    )
  }
  return list
})

function speak(text: string) {
  ttsSpeak(text)
}

function catIcon(cat: string) {
  const m: Record<string, string> = {
    '全部': '🌐', '大模型': '🧠', '提示词工程': '✍️', 'AI产品': '📱', '编程开发': '💻', '科技新闻': '📰'
  }
  return m[cat] || ''
}

function categoryStyle(cat: string) {
  const m: Record<string, string> = {
    '大模型': 'background:#2A1A44; color:#A78BFA;',
    '提示词工程': 'background:#1A3A2A; color:#10B981;',
    'AI产品': 'background:#1A2744; color:#3B82F6;',
    '编程开发': 'background:#3A2A1A; color:#F59E0B;',
    '科技新闻': 'background:#3A1A1A; color:#F87171;',
  }
  return m[cat] || ''
}
</script>
