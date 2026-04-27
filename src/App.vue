<template>
  <div class="flex min-h-screen" style="background:#0F172A; min-width:1024px;">
    <!-- Sidebar -->
    <aside class="fixed left-0 top-0 h-full w-[220px] flex flex-col z-50"
           style="background:#1E293B; border-right:1px solid #334155;">
      <!-- Logo -->
      <div class="px-6 py-6 border-b" style="border-color:#334155;">
        <div class="flex items-center gap-3">
          <div class="w-9 h-9 rounded-lg flex items-center justify-center text-xl"
               style="background:linear-gradient(135deg,#3B82F6,#10B981);">
            🎯
          </div>
          <div>
            <div class="font-bold text-sm" style="color:#F1F5F9; font-family:'Sora',sans-serif;">EnglishPro</div>
            <div class="text-xs" style="color:#64748B;">AI驱动英语学习</div>
          </div>
        </div>
      </div>

      <!-- Nav items -->
      <nav class="flex-1 px-3 py-4 space-y-1">
        <RouterLink
          v-for="item in navItems"
          :key="item.to"
          :to="item.to"
          class="nav-item flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all duration-200"
          :class="$route.path === item.to ? 'nav-active' : 'nav-default'"
        >
          <span class="text-lg">{{ item.icon }}</span>
          <span>{{ item.label }}</span>
        </RouterLink>
      </nav>

      <!-- Bottom streak badge -->
      <div class="px-3 py-4 border-t" style="border-color:#334155;">
        <div class="rounded-lg px-3 py-3" style="background:#0F172A;">
          <div class="flex items-center gap-2 mb-1">
            <span class="text-lg">🔥</span>
            <span class="text-sm font-semibold" style="color:#F59E0B;">{{ streak }} 天连续打卡</span>
          </div>
          <div class="text-xs" style="color:#64748B;">坚持就是胜利</div>
        </div>
      </div>
    </aside>

    <!-- Main content -->
    <main class="ml-[220px] flex-1 min-h-screen">
      <RouterView />
    </main>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useLearningStore } from '@/stores/learning'

const store = useLearningStore()
const streak = computed(() => store.streak)

const navItems = [
  { to: '/', icon: '🏠', label: '首页' },
  { to: '/daily', icon: '📚', label: '每日积累' },
  { to: '/tech', icon: '🤖', label: 'AI科技英语' },
  { to: '/travel', icon: '🌍', label: '旅游英语' },
  { to: '/speaking', icon: '🎤', label: '口语练习' },
]
</script>

<style scoped>
.nav-active {
  background: rgba(59, 130, 246, 0.15);
  color: #3B82F6;
  border: 1px solid rgba(59, 130, 246, 0.3);
}
.nav-default {
  color: #94A3B8;
  border: 1px solid transparent;
}
.nav-default:hover {
  background: rgba(255,255,255,0.05);
  color: #F1F5F9;
}
</style>
