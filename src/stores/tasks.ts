import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

export interface Task {
  id: number
  title: string
  description: string
  date: string
  completed: boolean
  important: boolean
  createdAt: string
}

export const useTaskStore = defineStore('tasks', () => {
  // State
  const tasks = ref<Task[]>([])

  // Computed
  const totalTasks = computed(() => tasks.value.length)
  
  const completedTasks = computed(() => 
    tasks.value.filter(t => t.completed).length
  )
  
  const todayTasks = computed(() => {
    const today = new Date().toISOString().split('T')[0]
    return tasks.value.filter(task => !task.completed && task.date === today)
  })
  
  const allTasks = computed(() => tasks.value)
  
  const importantTasks = computed(() => 
    tasks.value.filter(task => task.important)
  )
  
  const completedTasksList = computed(() => 
    tasks.value.filter(task => task.completed)
  )

  // Actions
  const addTask = (taskData: Omit<Task, 'id' | 'createdAt'>) => {
    const newTask: Task = {
      id: Date.now(),
      ...taskData,
      createdAt: new Date().toISOString()
    }
    tasks.value.unshift(newTask)
  }

  const updateTask = (id: number, taskData: Partial<Task>) => {
    const index = tasks.value.findIndex(t => t.id === id)
    if (index !== -1) {
      tasks.value[index] = { ...tasks.value[index], ...taskData } as Task
    }
  }

  const deleteTask = (id: number) => {
    const index = tasks.value.findIndex(t => t.id === id)
    if (index !== -1) {
      tasks.value.splice(index, 1)
    }
  }

  const toggleTaskComplete = (id: number) => {
    const task = tasks.value.find(t => t.id === id)
    if (task) {
      task.completed = !task.completed
    }
  }

  const toggleTaskImportant = (id: number) => {
    const task = tasks.value.find(t => t.id === id)
    if (task) {
      task.important = !task.important
    }
  }

  return {
    // State
    tasks,
    // Computed
    totalTasks,
    completedTasks,
    todayTasks,
    allTasks,
    importantTasks,
    completedTasksList,
    // Actions
    addTask,
    updateTask,
    deleteTask,
    toggleTaskComplete,
    toggleTaskImportant
  }
})
