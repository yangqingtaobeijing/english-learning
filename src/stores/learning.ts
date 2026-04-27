import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export type WordStatus = 'known' | 'fuzzy' | 'unknown'

export const useLearningStore = defineStore('learning', () => {
  // --- State ---
  const checkinDates = ref<string[]>(loadFromStorage('el_checkin_dates', []))
  const wordStatus = ref<Record<number, WordStatus>>(loadFromStorage('el_word_status', {}))
  const collectedTerms = ref<number[]>(loadFromStorage('el_collected_terms', []))
  const collectedPhrases = ref<string[]>(loadFromStorage('el_collected_phrases', []))
  const todayTasks = ref<{ words: boolean[]; sentences: boolean[]; speaking: boolean }>(
    loadFromStorage('el_today_tasks', { words: [false, false, false, false, false], sentences: [false, false, false], speaking: false })
  )

  // --- Helpers ---
  function loadFromStorage<T>(key: string, fallback: T): T {
    try {
      const raw = localStorage.getItem(key)
      return raw ? JSON.parse(raw) : fallback
    } catch {
      return fallback
    }
  }

  function saveToStorage(key: string, value: unknown) {
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch {}
  }

  // --- Today's date ---
  function todayStr() {
    return new Date().toISOString().slice(0, 10)
  }

  // --- Checkin ---
  const isCheckedInToday = computed(() => checkinDates.value.includes(todayStr()))

  function checkin() {
    const today = todayStr()
    if (!checkinDates.value.includes(today)) {
      checkinDates.value.push(today)
      saveToStorage('el_checkin_dates', checkinDates.value)
    }
  }

  const streak = computed(() => {
    const sorted = [...checkinDates.value].sort().reverse()
    if (!sorted.length) return 0
    let count = 0
    const now = new Date()
    for (let i = 0; i < sorted.length; i++) {
      const expected = new Date(now)
      expected.setDate(now.getDate() - i)
      const expectedStr = expected.toISOString().slice(0, 10)
      if (sorted[i] === expectedStr) {
        count++
      } else {
        break
      }
    }
    return count
  })

  // Month calendar
  function getMonthCheckins(year: number, month: number): Set<number> {
    const set = new Set<number>()
    checkinDates.value.forEach(d => {
      const dt = new Date(d)
      if (dt.getFullYear() === year && dt.getMonth() + 1 === month) {
        set.add(dt.getDate())
      }
    })
    return set
  }

  // --- Word status ---
  function setWordStatus(wordId: number, status: WordStatus) {
    wordStatus.value[wordId] = status
    saveToStorage('el_word_status', wordStatus.value)
  }

  function getWordStatus(wordId: number): WordStatus | null {
    return wordStatus.value[wordId] ?? null
  }

  // --- Collected terms ---
  const isTermCollected = (id: number) => collectedTerms.value.includes(id)

  function toggleTermCollect(id: number) {
    const idx = collectedTerms.value.indexOf(id)
    if (idx === -1) {
      collectedTerms.value.push(id)
    } else {
      collectedTerms.value.splice(idx, 1)
    }
    saveToStorage('el_collected_terms', collectedTerms.value)
  }

  // --- Collected phrases ---
  const isPhraseCollected = (id: string) => collectedPhrases.value.includes(id)

  function togglePhraseCollect(id: string) {
    const idx = collectedPhrases.value.indexOf(id)
    if (idx === -1) {
      collectedPhrases.value.push(id)
    } else {
      collectedPhrases.value.splice(idx, 1)
    }
    saveToStorage('el_collected_phrases', collectedPhrases.value)
  }

  // --- Today tasks ---
  function setWordTask(index: number, done: boolean) {
    todayTasks.value.words[index] = done
    saveToStorage('el_today_tasks', todayTasks.value)
    maybeAutoCheckin()
  }

  function setSentenceTask(index: number, done: boolean) {
    todayTasks.value.sentences[index] = done
    saveToStorage('el_today_tasks', todayTasks.value)
    maybeAutoCheckin()
  }

  function setSpeakingTask(done: boolean) {
    todayTasks.value.speaking = done
    saveToStorage('el_today_tasks', todayTasks.value)
    maybeAutoCheckin()
  }

  function maybeAutoCheckin() {
    const allWords = todayTasks.value.words.every(Boolean)
    const allSentences = todayTasks.value.sentences.every(Boolean)
    if (allWords && allSentences) {
      checkin()
    }
  }

  const todayProgress = computed(() => {
    const wordsDone = todayTasks.value.words.filter(Boolean).length
    const sentencesDone = todayTasks.value.sentences.filter(Boolean).length
    const speakingDone = todayTasks.value.speaking ? 1 : 0
    const total = 5 + 3 + 1
    const done = wordsDone + sentencesDone + speakingDone
    return { wordsDone, sentencesDone, speakingDone, total, done, percent: Math.round((done / total) * 100) }
  })

  // Weekly progress (Sun-Sat)
  const weekProgress = computed(() => {
    const now = new Date()
    const day = now.getDay()
    const dates: string[] = []
    for (let i = 0; i < 7; i++) {
      const d = new Date(now)
      d.setDate(now.getDate() - day + i)
      dates.push(d.toISOString().slice(0, 10))
    }
    const completed = dates.filter(d => checkinDates.value.includes(d)).length
    return { completed, total: 7, percent: Math.round((completed / 7) * 100), dates }
  })

  return {
    checkinDates,
    wordStatus,
    collectedTerms,
    collectedPhrases,
    todayTasks,
    isCheckedInToday,
    streak,
    checkin,
    getMonthCheckins,
    setWordStatus,
    getWordStatus,
    isTermCollected,
    toggleTermCollect,
    isPhraseCollected,
    togglePhraseCollect,
    setWordTask,
    setSentenceTask,
    setSpeakingTask,
    todayProgress,
    weekProgress,
  }
})
