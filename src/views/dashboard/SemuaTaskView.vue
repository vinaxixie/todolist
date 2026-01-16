<template>
  <div class="p-4 sm:p-6 md:p-8">
    <!-- Header -->
    <div class="mb-6 sm:mb-8 animate-fade-in">
      <h1 class="text-2xl sm:text-3xl md:text-4xl font-bold bg-gradient-to-r from-purple-600 via-violet-600 to-fuchsia-600 bg-clip-text text-transparent mb-2 animate-slide-up">
        Semua tugas
      </h1>
      <p class="text-sm sm:text-base text-gray-600 dark:text-gray-400 animate-slide-up animation-delay-100">Lihat dan kelola semua tugas Anda.</p>
    </div>

    <!-- Search and Filter -->
    <div class="flex flex-col md:flex-row gap-4 mb-6 animate-slide-up animation-delay-200">
      <div class="flex-1 relative">
        <div class="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
          <svg class="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
          </svg>
        </div>
        <input
          v-model="searchQuery"
          type="text"
          placeholder="Cari tugas..."
          class="w-full pl-12 pr-4 py-3 border-2 border-purple-200 dark:border-gray-600 rounded-xl focus:ring-4 focus:ring-purple-500/20 focus:border-purple-500 transition-all duration-200 bg-white/80 dark:bg-gray-800/80 dark:text-white backdrop-blur-xl"
        />
      </div>
      
      <!-- tambah tugas -->
      <button
        @click="showAddModal = true"
        class="px-4 sm:px-6 py-3 bg-gradient-to-r from-purple-500 to-fuchsia-500 text-white rounded-xl shadow-lg hover:shadow-xl transform hover:scale-[1.02] transition-all duration-200 font-semibold flex items-center gap-2 whitespace-nowrap"
      >
        <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"></path>
        </svg>
        <span class="hidden sm:inline">Tambah Tugas</span>
        <span class="sm:hidden">Tambah</span>
      </button>
    </div>

    <div class="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl rounded-2xl p-6 shadow-lg border border-purple-100 dark:border-gray-700 animate-slide-up animation-delay-300">
      <div v-if="filteredTasks.length === 0" class="text-center py-12">
        <svg class="h-24 w-24 text-gray-300 dark:text-gray-600 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
        </svg>
        <p class="text-gray-500 dark:text-gray-400 text-lg">tugas tidak ditemukan</p>
      </div>

      <div v-else class="space-y-3">
        <div
          v-for="task in filteredTasks"
          :key="task.id"
          :class="[
            'group flex items-start gap-4 p-4 rounded-xl border-2 transition-all duration-200',
            task.completed ? 'border-gray-200 dark:border-gray-700 bg-gray-50/50 dark:bg-gray-900/50' : 
            getDeadlineStatus(task.date, task.completed).status === 'overdue' ? 'border-red-300 dark:border-red-800 bg-red-50/50 dark:bg-red-900/20 hover:bg-red-50 dark:hover:bg-red-900/30' :
            getDeadlineStatus(task.date, task.completed).status === 'today' ? 'border-orange-300 dark:border-orange-800 bg-orange-50/50 dark:bg-orange-900/20 hover:bg-orange-50 dark:hover:bg-orange-900/30' :
            getDeadlineStatus(task.date, task.completed).status === 'soon' ? 'border-yellow-300 dark:border-yellow-800 bg-yellow-50/50 dark:bg-yellow-900/20 hover:bg-yellow-50 dark:hover:bg-yellow-900/30' :
            'border-gray-200 dark:border-gray-700 hover:border-purple-300 dark:hover:border-purple-600 hover:bg-purple-50/50 dark:hover:bg-purple-900/20'
          ]"
        >
          <button @click="toggleTaskComplete(task.id)" class="mt-1 flex-shrink-0">
            <div
              :class="[
                'h-6 w-6 rounded-lg border-2 flex items-center justify-center transition-all duration-200',
                task.completed 
                  ? 'bg-gradient-to-br from-purple-500 to-violet-500 border-purple-500' 
                  : 'border-gray-300 hover:border-purple-500'
              ]"
            >
              <svg v-if="task.completed" class="h-4 w-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7"></path>
              </svg>
            </div>
          </button>

          <div class="flex-1 min-w-0">
            <h3 :class="['text-lg font-semibold transition-all duration-200', task.completed ? 'line-through text-gray-400 dark:text-gray-500' : 'text-gray-800 dark:text-white']">
              {{ task.title }}
            </h3>
            <p :class="['text-sm mt-1', task.completed ? 'line-through text-gray-300 dark:text-gray-600' : 'text-gray-600 dark:text-gray-300']">
              {{ task.description }}
            </p>
            <div class="flex items-center gap-3 mt-2">
              <span v-if="task.important" class="inline-flex items-center gap-1 px-2 py-1 bg-yellow-100 text-yellow-700 rounded-lg text-xs font-medium">
                <svg class="h-3 w-3" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path>
                </svg>
                Penting
              </span>
              
              <span
                v-if="!task.completed"
                :class="[
                  'inline-flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-semibold',
                  getDeadlineStatus(task.date, task.completed).color === 'red' ? 'bg-red-100 text-red-700' :
                  getDeadlineStatus(task.date, task.completed).color === 'orange' ? 'bg-orange-100 text-orange-700' :
                  getDeadlineStatus(task.date, task.completed).color === 'yellow' ? 'bg-yellow-100 text-yellow-700' :
                  'bg-blue-100 text-blue-700'
                ]"
              >
                <svg class="h-3 w-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
                {{ getDeadlineStatus(task.date, task.completed).label }}
                <span v-if="getDeadlineStatus(task.date, task.completed).days !== undefined">
                  ({{ getDeadlineStatus(task.date, task.completed).status === 'overdue' ? 
                    `${getDeadlineStatus(task.date, task.completed).days} hari yang lalu` : 
                    getDaysText(getDeadlineStatus(task.date, task.completed).days || 0) }})
                </span>
              </span>
              
              <span class="text-xs text-gray-500 dark:text-gray-400">{{ formatDate(task.date) }}</span>
            </div>
          </div>

          <div class="flex-shrink-0 flex items-center gap-1 sm:gap-2 opacity-100 sm:opacity-0 group-hover:opacity-100 transition-opacity duration-200">
            <button
              v-if="!task.completed"
              @click="editTask(task)"
              class="p-1.5 sm:p-2 text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/30 rounded-lg transition-colors"
              title="Edit"
            >
              <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path>
              </svg>
            </button>
            <button
              @click="deleteTask(task.id)"
              class="p-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/30 rounded-lg transition-colors"
              title="Hapus"
            >
              <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Edit Tugas -->
    <div
      v-if="showEditModal"
      class="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4"
      @click.self="closeEditModal"
    >
      <div class="bg-white dark:bg-gray-800 rounded-2xl p-8 max-w-md w-full shadow-2xl transform transition-all">
        <h3 class="text-2xl font-bold text-gray-800 dark:text-white mb-6">Edit Tugas</h3>
        
        <form @submit.prevent="saveTask" class="space-y-4">
          <div>
            <label class="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Judul Tugas</label>
            <input
              v-model="taskForm.title"
              type="text"
              required
              class="w-full px-4 py-3 border-2 border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-xl focus:ring-4 focus:ring-purple-500/20 focus:border-purple-500 transition-all"
              placeholder="Masukkan judul tugas"
            />
          </div>

          <div>
            <label class="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Deskripsi</label>
            <textarea
              v-model="taskForm.description"
              rows="3"
              class="w-full px-4 py-3 border-2 border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-xl focus:ring-4 focus:ring-purple-500/20 focus:border-purple-500 transition-all resize-none"
              placeholder="Masukkan deskripsi tugas"
            ></textarea>
          </div>

          <div>
            <label class="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Pilih Tenggat</label>
            <input
              v-model="taskForm.date"
              type="date"
              required
              :min="minDate"
              class="w-full px-4 py-3 border-2 border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-xl focus:ring-4 focus:ring-purple-500/20 focus:border-purple-500 transition-all"
            />
          </div>

          <div class="flex items-center">
            <input
              id="important-edit"
              v-model="taskForm.important"
              type="checkbox"
              class="h-4 w-4 text-purple-600 focus:ring-purple-500 border-gray-300 dark:border-gray-600 dark:bg-gray-700 rounded cursor-pointer"
            />
            <label for="important-edit" class="ml-2 text-sm font-medium text-gray-700 dark:text-gray-300 cursor-pointer">
              Tandai sebagai penting
            </label>
          </div>

          <div class="flex gap-3 pt-4">
            <button
              type="button"
              @click="closeEditModal"
              class="flex-1 px-4 py-3 border-2 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700 transition-all font-semibold"
            >
              Batal
            </button>
            <button
              type="submit"
              class="flex-1 px-4 py-3 bg-gradient-to-r from-purple-600 via-violet-600 to-fuchsia-600 text-white rounded-xl shadow-lg hover:shadow-xl transform hover:scale-[1.02] transition-all font-semibold"
            >
              Simpan
            </button>
          </div>
        </form>
      </div>
    </div>

    <!-- tambah tugas -->
    <div
      v-if="showAddModal"
      class="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4"
      @click.self="closeAddModal"
    >
      <div class="bg-white dark:bg-gray-800 rounded-2xl p-8 max-w-md w-full shadow-2xl transform transition-all">
        <h3 class="text-2xl font-bold text-gray-800 dark:text-white mb-6">Tambah Tugas Baru</h3>
        
        <form @submit.prevent="addNewTask" class="space-y-4">
          <div>
            <label class="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Judul Tugas</label>
            <input
              v-model="taskForm.title"
              type="text"
              required
              class="w-full px-4 py-3 border-2 border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-xl focus:ring-4 focus:ring-purple-500/20 focus:border-purple-500 transition-all"
              placeholder="Masukkan judul tugas"
            />
          </div>

          <div>
            <label class="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Deskripsi</label>
            <textarea
              v-model="taskForm.description"
              rows="3"
              class="w-full px-4 py-3 border-2 border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-xl focus:ring-4 focus:ring-purple-500/20 focus:border-purple-500 transition-all resize-none"
              placeholder="Masukkan deskripsi tugas"
            ></textarea>
          </div>

          <div>
            <label class="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Pilih Tenggat</label>
            <input
              v-model="taskForm.date"
              type="date"
              required
              :min="minDate"
              class="w-full px-4 py-3 border-2 border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-xl focus:ring-4 focus:ring-purple-500/20 focus:border-purple-500 transition-all"
            />
          </div>

          <div class="flex items-center">
            <input
              id="important-add"
              v-model="taskForm.important"
              type="checkbox"
              class="h-4 w-4 text-purple-600 focus:ring-purple-500 border-gray-300 dark:border-gray-600 dark:bg-gray-700 rounded cursor-pointer"
            />
            <label for="important-add" class="ml-2 text-sm font-medium text-gray-700 dark:text-gray-300 cursor-pointer">
              Tandai sebagai penting
            </label>
          </div>

          <div class="flex gap-3 pt-4">
            <button
              type="button"
              @click="closeAddModal"
              class="flex-1 px-4 py-3 border-2 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700 transition-all font-semibold"
            >
              Batal
            </button>
            <button
              type="submit"
              class="flex-1 px-4 py-3 bg-gradient-to-r from-purple-500 to-fuchsia-500 text-white rounded-xl shadow-lg hover:shadow-xl transform hover:scale-[1.02] transition-all font-semibold"
            >
              Tambah
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useTaskStore, type Task } from '@/stores/tasks'

// Store
const taskStore = useTaskStore()

// State
const searchQuery = ref('')
const showEditModal = ref(false)
const showAddModal = ref(false)
const editingTaskId = ref<number | null>(null)
const taskForm = ref({
  title: '',
  description: '',
  date: new Date().toISOString().split('T')[0] as string,
  important: false
})

// Min date for date input (today)
const minDate = computed(() => new Date().toISOString().split('T')[0])

// Computed
const filteredTasks = computed(() => {
  if (!searchQuery.value) return taskStore.allTasks
  const query = searchQuery.value.toLowerCase()
  return taskStore.allTasks.filter(task =>
    task.title.toLowerCase().includes(query) || task.description.toLowerCase().includes(query)
  )
})

// Methods
const getDeadlineStatus = (dateString: string, completed: boolean) => {
  if (completed) return { status: 'completed', color: 'green', label: 'Selesai' }
  
  const taskDate = new Date(dateString)
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  taskDate.setHours(0, 0, 0, 0)
  
  const diffTime = taskDate.getTime() - today.getTime()
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
  
  if (diffDays < 0) {
    return { status: 'overdue', color: 'red', label: 'Terlambat', days: Math.abs(diffDays) }
  } else if (diffDays === 0) {
    return { status: 'today', color: 'orange', label: 'Hari Ini', days: 0 }
  } else if (diffDays <= 2) {
    return { status: 'soon', color: 'yellow', label: 'Segera', days: diffDays }
  } else {
    return { status: 'safe', color: 'blue', label: 'Aman', days: diffDays }
  }
}

const getDaysText = (days: number) => {
  if (days === 0) return 'hari ini'
  if (days === 1) return 'besok'
  return `${days} hari lagi`
}

const toggleTaskComplete = (id: number) => {
  taskStore.toggleTaskComplete(id)
}

const editTask = (task: Task) => {
  editingTaskId.value = task.id
  taskForm.value = {
    title: task.title,
    description: task.description,
    date: task.date,
    important: task.important
  }
  showEditModal.value = true
}

const saveTask = () => {
  if (editingTaskId.value) {
    taskStore.updateTask(editingTaskId.value, taskForm.value)
  }
  closeEditModal()
}

const addNewTask = () => {
  taskStore.addTask({
    title: taskForm.value.title,
    description: taskForm.value.description,
    date: taskForm.value.date,
    important: taskForm.value.important,
    completed: false
  })
  closeAddModal()
}

const closeEditModal = () => {
  showEditModal.value = false
  editingTaskId.value = null
  taskForm.value = {
    title: '',
    description: '',
    date: new Date().toISOString().split('T')[0] as string,
    important: false
  }
}

const closeAddModal = () => {
  showAddModal.value = false
  taskForm.value = {
    title: '',
    description: '',
    date: new Date().toISOString().split('T')[0] as string,
    important: false
  }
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
