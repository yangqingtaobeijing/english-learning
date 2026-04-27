<template>
  <div class="p-8" style="color:#F1F5F9;">
    <!-- Header -->
    <div class="mb-6">
      <h1 class="text-2xl font-bold mb-1" style="font-family:'Sora',sans-serif;">每日积累</h1>
      <p class="text-sm" style="color:#64748B;">每天 5 个单词 + 3 个句子，场景驱动，不搞抽象记忆。</p>
    </div>

    <!-- Word progress bar -->
    <div class="rounded-2xl p-5 mb-6" style="background:#1E293B; border:1px solid #334155;">
      <div class="flex items-center justify-between mb-3">
        <span class="text-sm font-semibold">今日单词进度</span>
        <span class="text-sm" style="color:#3B82F6;">{{ learnedCount }}/5 已学</span>
      </div>
      <div class="h-2 rounded-full" style="background:#0F172A;">
        <div class="h-2 rounded-full transition-all duration-500"
             :style="`width:${learnedCount * 20}%; background:linear-gradient(90deg,#3B82F6,#10B981);`"></div>
      </div>
    </div>

    <!-- Filter tabs -->
    <div class="flex gap-2 mb-6 flex-wrap">
      <button v-for="tag in filterTags" :key="tag"
              @click="activeFilter = tag"
              class="px-4 py-1.5 rounded-full text-sm transition-all duration-200"
              :style="activeFilter === tag
                ? 'background:#3B82F6; color:white; font-weight:600;'
                : 'background:#1E293B; color:#94A3B8; border:1px solid #334155;'">
        {{ tag }}
      </button>
    </div>

    <!-- Word cards grid -->
    <div class="grid grid-cols-3 gap-5 mb-10">
      <div v-for="(word, i) in displayWords" :key="word.id"
           class="flip-card h-[240px] cursor-pointer"
           :class="{ flipped: flippedCards.has(word.id) }"
           @click="toggleFlip(word.id)">
        <div class="flip-card-inner">
          <!-- Front -->
          <div class="flip-card-front rounded-2xl p-5 flex flex-col justify-between"
               style="background:#1E293B; border:1px solid #334155;">
            <div>
              <div class="flex items-center justify-between mb-1">
                <span class="text-xs px-2 py-0.5 rounded-full"
                      :style="tagStyle(word.tags[0])">
                  {{ word.tags[0] }}
                </span>
                <span class="text-xs px-2 py-0.5 rounded-full"
                      style="background:#0F172A; color:#64748B;">
                  {{ difficultyLabel(word.difficulty) }}
                </span>
              </div>
              <div class="text-2xl font-bold mt-3 mb-1" style="font-family:'Sora',sans-serif; color:#F1F5F9;">
                {{ word.word }}
              </div>
              <div class="text-sm mb-3" style="color:#64748B; font-family:'JetBrains Mono',monospace;">{{ word.phonetic }}</div>
            </div>
            <div class="flex items-center justify-between">
              <button @click.stop="speak(word.word)"
                      class="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs transition-all"
                      style="background:#0F172A; color:#3B82F6; border:1px solid #1E3A5F;">
                🔊 朗读
              </button>
              <span class="text-xs" style="color:#475569;">点击翻转</span>
            </div>
          </div>

          <!-- Back -->
          <div class="flip-card-back rounded-2xl p-5 flex flex-col justify-between"
               style="background:#1A2744; border:1px solid #1E3A5F;">
            <div>
              <div class="text-xl font-bold mb-1" style="color:#3B82F6; font-family:'Sora',sans-serif;">{{ word.word }}</div>
              <div class="text-lg font-semibold mb-3" style="color:#F1F5F9;">{{ word.meaning }}</div>
              <div class="text-xs italic mb-1" style="color:#94A3B8;">{{ word.example }}</div>
              <div class="text-xs" style="color:#64748B;">{{ word.exampleCn }}</div>
            </div>
            <!-- Status buttons -->
            <div class="flex gap-2" @click.stop>
              <button @click="setStatus(word.id, i, 'known')"
                      class="flex-1 py-1.5 rounded-lg text-xs font-semibold transition-all"
                      :style="wordStatus(word.id) === 'known'
                        ? 'background:#10B981; color:white;'
                        : 'background:#0F172A; color:#10B981; border:1px solid #166534;'">
                认识 ✓
              </button>
              <button @click="setStatus(word.id, i, 'fuzzy')"
                      class="flex-1 py-1.5 rounded-lg text-xs font-semibold transition-all"
                      :style="wordStatus(word.id) === 'fuzzy'
                        ? 'background:#F59E0B; color:black;'
                        : 'background:#0F172A; color:#F59E0B; border:1px solid #92400E;'">
                模糊 ?
              </button>
              <button @click="setStatus(word.id, i, 'unknown')"
                      class="flex-1 py-1.5 rounded-lg text-xs font-semibold transition-all"
                      :style="wordStatus(word.id) === 'unknown'
                        ? 'background:#EF4444; color:white;'
                        : 'background:#0F172A; color:#EF4444; border:1px solid #991B1B;'">
                不认识 ✗
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Sentence practice section -->
    <div class="mb-6">
      <h2 class="text-lg font-semibold mb-4" style="font-family:'Sora',sans-serif;">句子练习</h2>
      <div class="space-y-4">
        <div v-for="(sent, i) in displaySentences" :key="sent.id"
             class="rounded-2xl p-5" style="background:#1E293B; border:1px solid #334155;">
          <div class="flex items-start justify-between gap-4">
            <div class="flex-1">
              <div class="text-xs mb-2 px-2 py-0.5 rounded-full inline-block"
                   style="background:#1A2744; color:#3B82F6; border:1px solid #1E3A5F;">
                {{ sent.scene }}
              </div>
              <div class="text-base font-medium mb-2" style="color:#F1F5F9; font-family:'Sora',sans-serif;">{{ sent.english }}</div>
              <div class="text-sm" style="color:#64748B;">{{ sent.chinese }}</div>
            </div>
            <div class="flex flex-col gap-2 items-end shrink-0">
              <button @click="speak(sent.english)"
                      class="px-3 py-1.5 rounded-lg text-xs transition-all"
                      style="background:#0F172A; color:#3B82F6; border:1px solid #1E3A5F;">
                🔊 朗读
              </button>
              <button @click="store.setSentenceTask(i, !todayTasks.sentences[i])"
                      class="px-3 py-1.5 rounded-lg text-xs transition-all"
                      :style="todayTasks.sentences[i]
                        ? 'background:#10B981; color:white;'
                        : 'background:#0F172A; color:#94A3B8; border:1px solid #334155;'">
                {{ todayTasks.sentences[i] ? '✓ 已完成' : '标记完成' }}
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
import { words } from '@/data/words'
import { sentences } from '@/data/sentences'
import { useLearningStore } from '@/stores/learning'
import { speak as ttsSpeak } from '@/utils/tts'
import type { WordStatus } from '@/stores/learning'

const store = useLearningStore()
const todayTasks = computed(() => store.todayTasks)
const flippedCards = ref<Set<number>>(new Set())

const filterTags = ['全部', '工作', '旅游', 'AI科技', '日常']
const activeFilter = ref('全部')

const displayWords = computed(() => {
  const pool = activeFilter.value === '全部' ? words : words.filter(w => w.tags.includes(activeFilter.value as any))
  return pool.slice(0, 15)
})

const displaySentences = computed(() => sentences.slice(0, 3))

const learnedCount = computed(() => {
  return displayWords.value.slice(0, 5).filter(w => store.getWordStatus(w.id) !== null).length
})

function toggleFlip(id: number) {
  if (flippedCards.value.has(id)) flippedCards.value.delete(id)
  else flippedCards.value.add(id)
}

function speak(text: string) {
  ttsSpeak(text)
}

function wordStatus(id: number) {
  return store.getWordStatus(id)
}

function setStatus(wordId: number, index: number, status: WordStatus) {
  store.setWordStatus(wordId, status)
  if (status !== 'unknown' && index < 5) {
    store.setWordTask(index, true)
  }
}

function tagStyle(tag: string | undefined) {
  if (!tag) return 'background:#1E293B; color:#94A3B8;'
  const map: Record<string, string> = {
    '工作': 'background:#1A2744; color:#3B82F6; border:1px solid #1E3A5F;',
    '旅游': 'background:#1A3A2A; color:#10B981; border:1px solid #166534;',
    'AI科技': 'background:#2A1A44; color:#A78BFA; border:1px solid #4C1D95;',
    '日常': 'background:#3A2A1A; color:#F59E0B; border:1px solid #92400E;',
  }
  return map[tag] || 'background:#1E293B; color:#94A3B8;'
}

function difficultyLabel(d: 1 | 2 | 3) {
  return d === 1 ? '⭐ 基础' : d === 2 ? '⭐⭐ 中级' : '⭐⭐⭐ 进阶'
}
</script>
