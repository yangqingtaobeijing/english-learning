<template>
  <div class="p-8" style="color:#F1F5F9;">
    <!-- Header -->
    <div class="mb-6">
      <h1 class="text-2xl font-bold mb-1" style="font-family:'Sora',sans-serif;">旅游英语</h1>
      <p class="text-sm" style="color:#64748B;">7 大场景，常用句速查 + 情景对话，出发前突击或当场查用。</p>
    </div>

    <!-- Search bar -->
    <div class="relative mb-6">
      <span class="absolute left-3 top-1/2 -translate-y-1/2 text-sm" style="color:#64748B;">🔍</span>
      <input v-model="searchQuery"
             placeholder="搜索所有场景的句子..."
             class="w-full pl-9 pr-4 py-2.5 rounded-xl text-sm outline-none transition-all"
             style="background:#1E293B; border:1px solid #334155; color:#F1F5F9;"
             @focus="e => (e.target as HTMLElement).style.borderColor='#3B82F6'"
             @blur="e => (e.target as HTMLElement).style.borderColor='#334155'"/>
    </div>

    <!-- Search results -->
    <div v-if="searchQuery.trim()" class="mb-8">
      <div class="text-sm mb-3" style="color:#94A3B8;">找到 {{ searchResults.length }} 条结果</div>
      <div v-if="searchResults.length === 0" class="text-center py-8" style="color:#475569;">没有找到相关句子</div>
      <div v-else class="space-y-3">
        <div v-for="r in searchResults" :key="r.key"
             class="rounded-xl p-4" style="background:#1E293B; border:1px solid #334155;">
          <div class="text-xs mb-2 px-2 py-0.5 rounded-full inline-block"
               style="background:#1A2744; color:#3B82F6;">{{ r.sceneName }}</div>
          <div class="font-medium mb-1" style="color:#F1F5F9;">{{ r.english }}</div>
          <div class="text-sm mb-1" style="color:#64748B;">{{ r.chinese }}</div>
          <div class="text-xs font-mono" style="color:#475569;">{{ r.phonetic }}</div>
          <button @click="speak(r.english)" class="mt-2 px-3 py-1 rounded-lg text-xs"
                  style="background:#0F172A; color:#3B82F6; border:1px solid #1E3A5F;">🔊 朗读</button>
        </div>
      </div>
    </div>

    <!-- Scene grid (shown when no search) -->
    <template v-if="!searchQuery.trim()">
      <div v-if="!activeScene" class="grid grid-cols-4 gap-4">
        <div v-for="scene in scenes" :key="scene.id"
             @click="activeScene = scene.id"
             class="rounded-2xl p-5 cursor-pointer transition-all duration-200 hover:scale-[1.02] hover:border-blue-500/50"
             style="background:#1E293B; border:1px solid #334155;">
          <div class="text-4xl mb-3">{{ scene.icon }}</div>
          <div class="font-semibold mb-1" style="font-family:'Sora',sans-serif;">{{ scene.name }}</div>
          <div class="text-xs mb-3" style="color:#64748B;">{{ scene.description }}</div>
          <div class="text-xs" style="color:#3B82F6;">{{ scene.phrases.length }} 个常用句 →</div>
        </div>
      </div>

      <!-- Scene detail -->
      <div v-else>
        <button @click="activeScene = null"
                class="flex items-center gap-2 mb-6 text-sm transition-all"
                style="color:#3B82F6;">
          ← 返回场景列表
        </button>
        <div v-if="currentScene">
          <!-- Scene header -->
          <div class="flex items-center gap-4 mb-6">
            <span class="text-4xl">{{ currentScene.icon }}</span>
            <div>
              <h2 class="text-xl font-bold" style="font-family:'Sora',sans-serif;">{{ currentScene.name }}</h2>
              <p class="text-sm" style="color:#64748B;">{{ currentScene.description }}</p>
            </div>
          </div>

          <!-- Tab: phrases / dialogue -->
          <div class="flex gap-2 mb-5">
            <button @click="sceneTab = 'phrases'"
                    class="px-5 py-2 rounded-xl text-sm transition-all"
                    :style="sceneTab === 'phrases' ? 'background:#3B82F6; color:white;' : 'background:#1E293B; color:#94A3B8; border:1px solid #334155;'">
              常用句
            </button>
            <button @click="sceneTab = 'dialogue'"
                    class="px-5 py-2 rounded-xl text-sm transition-all"
                    :style="sceneTab === 'dialogue' ? 'background:#3B82F6; color:white;' : 'background:#1E293B; color:#94A3B8; border:1px solid #334155;'">
              情景对话
            </button>
          </div>

          <!-- Phrases list -->
          <div v-if="sceneTab === 'phrases'" class="space-y-3">
            <div v-for="(phrase, i) in currentScene.phrases" :key="i"
                 class="rounded-xl p-4 flex items-start justify-between gap-4"
                 style="background:#1E293B; border:1px solid #334155;">
              <div class="flex-1">
                <div class="font-medium mb-1" style="color:#F1F5F9;">{{ phrase.english }}</div>
                <div class="text-sm mb-1" style="color:#94A3B8;">{{ phrase.chinese }}</div>
                <div class="text-xs font-mono" style="color:#475569;">{{ phrase.phonetic }}</div>
              </div>
              <div class="flex gap-2 shrink-0">
                <button @click="speak(phrase.english)"
                        class="px-3 py-1.5 rounded-lg text-xs"
                        style="background:#0F172A; color:#3B82F6; border:1px solid #1E3A5F;">
                  🔊
                </button>
                <button @click="store.togglePhraseCollect(currentScene!.id + '-' + i)"
                        class="px-3 py-1.5 rounded-lg text-xs transition-all"
                        :style="store.isPhraseCollected(currentScene!.id + '-' + i)
                          ? 'background:#F59E0B; color:black;'
                          : 'background:#0F172A; color:#94A3B8; border:1px solid #334155;'">
                  {{ store.isPhraseCollected(currentScene!.id + '-' + i) ? '⭐' : '☆' }}
                </button>
              </div>
            </div>
          </div>

          <!-- Dialogue -->
          <div v-if="sceneTab === 'dialogue'" class="space-y-3">
            <div v-for="(line, i) in currentScene.dialogue" :key="i"
                 class="flex gap-3"
                 :class="line.role === 'B' ? 'flex-row-reverse' : ''">
              <div class="w-8 h-8 rounded-full flex items-center justify-center text-sm shrink-0"
                   :style="line.role === 'A' ? 'background:#1A2744; color:#3B82F6;' : 'background:#1A3A2A; color:#10B981;'">
                {{ line.role }}
              </div>
              <div class="max-w-[70%] rounded-2xl p-3"
                   :style="line.role === 'A'
                     ? 'background:#1E293B; border:1px solid #334155;'
                     : 'background:#1A3A2A; border:1px solid #166534;'">
                <div class="text-sm font-medium mb-1" style="color:#F1F5F9;">{{ line.english }}</div>
                <div class="text-xs mb-2" style="color:#64748B;">{{ line.chinese }}</div>
                <button @click="speak(line.english)"
                        class="text-xs px-2 py-1 rounded"
                        style="background:#0F172A; color:#3B82F6; border:1px solid #1E3A5F;">
                  🔊
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </template>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { travelScenes } from '@/data/travelPhrases'
import { useLearningStore } from '@/stores/learning'
import { speak as ttsSpeak } from '@/utils/tts'

const store = useLearningStore()
const scenes = travelScenes
const activeScene = ref<string | null>(null)
const sceneTab = ref<'phrases' | 'dialogue'>('phrases')
const searchQuery = ref('')

const currentScene = computed(() => scenes.find(s => s.id === activeScene.value) ?? null)

const searchResults = computed(() => {
  if (!searchQuery.value.trim()) return []
  const q = searchQuery.value.trim().toLowerCase()
  const results: Array<{ key: string; sceneName: string; english: string; chinese: string; phonetic: string }> = []
  scenes.forEach(scene => {
    scene.phrases.forEach((p, i) => {
      if (p.english.toLowerCase().includes(q) || p.chinese.includes(q)) {
        results.push({ key: `${scene.id}-${i}`, sceneName: scene.name, ...p })
      }
    })
  })
  return results
})

function speak(text: string) {
  ttsSpeak(text)
}
</script>
