<template>
  <div class="p-4 sm:p-6 md:p-8">
    <!-- Header -->
    <div class="mb-6 sm:mb-8 animate-fade-in">
      <h1 class="text-2xl sm:text-3xl md:text-4xl font-bold bg-gradient-to-r from-purple-600 via-violet-600 to-fuchsia-600 bg-clip-text text-transparent mb-2 animate-slide-up">
        Tugas Selesai
      </h1>
      <p class="text-sm sm:text-base text-gray-600 dark:text-gray-400 animate-slide-up animation-delay-100">Tugas yang sudah Anda selesaikan.</p>
    </div>

    <!-- cari -->
    <div class="mb-6 animate-slide-up animation-delay-200">
      <div class="relative">
        <div class="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
          <svg class="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
          </svg>
        </div>
        <input
          v-model="searchQuery"
          type="text"
          placeholder="Cari tugas selesai..."
          class="w-full pl-12 pr-4 py-3 border-2 border-purple-200 dark:border-gray-600 rounded-xl focus:ring-4 focus:ring-purple-500/20 focus:border-purple-500 transition-all duration-200 bg-white/80 dark:bg-gray-800/80 dark:text-white backdrop-blur-xl"
        />
      </div>
    </div>

    <!-- Daftar Tugas -->
    <div class="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl rounded-2xl p-6 shadow-lg border border-purple-100 dark:border-gray-700 animate-slide-up animation-delay-300">
      <div v-if="filteredCompletedTasks.length === 0" class="text-center py-12">
        <svg class="h-24 w-24 text-gray-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
        </svg>
        <p class="text-gray-500 text-lg">Belum ada tugas yang selesai</p>
      </div>

      <div v-else class="space-y-3">
        <div
          v-for="task in filteredCompletedTasks"
          :key="task.id"
          class="group flex items-start gap-4 p-4 rounded-xl border-2 border-green-200 bg-green-50/30 hover:bg-green-50/60 transition-all duration-200"
        >
          <div class="mt-1 flex-shrink-0 cursor-not-allowed">
            <div class="h-6 w-6 rounded-lg border-2 bg-gradient-to-br from-green-500 to-emerald-500 border-green-500 flex items-center justify-center transition-all duration-200">
              <svg class="h-4 w-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7"></path>
              </svg>
            </div>
          </div>

          <div class="flex-1 min-w-0">
            <div class="flex items-start gap-2">
              <svg class="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
              </svg> 
              <div class="flex-1">
                <h3 class="text-lg font-semibold line-through text-gray-400 transition-all duration-200">
                  {{ task.title }}
                </h3>
                <p class="text-sm mt-1 line-through text-gray-300">
                  {{ task.description }}
                </p>
                <div class="flex items-center gap-3 mt-2">
                  <span v-if="task.important" class="inline-flex items-center gap-1 px-2 py-1 bg-yellow-100 text-yellow-700 rounded-lg text-xs font-medium opacity-60">
                    <svg class="h-3 w-3" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path>
                    </svg>
                    Penting
                  </span>
                  <span class="text-xs text-gray-500">{{ formatDate(task.date) }}</span>
                </div>
              </div>
            </div>
          </div>

          <div class="flex-shrink-0 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
            <button @click="deleteTask(task.id)" class="p-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/30 rounded-lg transition-colors" title="Hapus">
              <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useTaskStore } from '@/stores/tasks'

// Store
const taskStore = useTaskStore()

// State
const searchQuery = ref('')

// Computed
const filteredCompletedTasks = computed(() => {
  if (!searchQuery.value) return taskStore.completedTasksList
  const query = searchQuery.value.toLowerCase()
  return taskStore.completedTasksList.filter(task =>
    task.title.toLowerCase().includes(query) || task.description.toLowerCase().includes(query)
  )
})

// Methods
const toggleTaskComplete = (id: number) => {
  taskStore.toggleTaskComplete(id)
}

const deleteTask = (id: number) => {
  if (confirm('Apakah Anda yakin ingin menghapus tugas ini?')) {
    taskStore.deleteTask(id)
  }
}

const formatDate = (dateString: string) => {
  const date = new Date(dateString)
  return date.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })
}
</script>
