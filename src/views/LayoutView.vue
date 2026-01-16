<template>
  <div class="min-h-screen bg-gradient-to-br from-purple-50 to-fuchsia-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 transition-colors duration-300">
    <!-- Mobile -->
    <div
      v-if="isMobileMenuOpen"
      @click="isMobileMenuOpen = false"
      class="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 lg:hidden"
    ></div>

    <!-- Mobile Header -->
    <div class="lg:hidden fixed top-0 left-0 right-0 bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl border-b border-purple-200 dark:border-gray-700 z-30 px-4 py-3 flex items-center justify-between">
      <div class="flex items-center space-x-3">
        <div class="h-8 w-8 bg-gradient-to-br from-purple-500 to-fuchsia-500 rounded-lg flex items-center justify-center">
          <svg class="h-5 w-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
          </svg>
        </div>
        <span class="text-lg font-bold bg-gradient-to-r from-purple-500 to-fuchsia-500 bg-clip-text text-transparent">TodoList</span>
      </div>
      <button
        @click="isMobileMenuOpen = !isMobileMenuOpen"
        class="p-2 rounded-lg hover:bg-purple-100 dark:hover:bg-gray-700 transition-colors"
      >
        <svg class="h-6 w-6 text-gray-700 dark:text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path>
        </svg>
      </button>
    </div>

    <div class="flex h-screen overflow-hidden">
      <!-- Sidebar -->
      <aside
        :class="[
          'bg-gradient-to-b from-purple-500 to-fuchsia-500 dark:from-gray-800 dark:via-gray-900 dark:to-black text-white transition-all duration-300 flex flex-col fixed lg:relative z-50 h-screen top-0 bottom-0',
          'lg:' + (isSidebarOpen ? 'w-64' : 'w-20'),
          isMobileMenuOpen ? 'translate-x-0 w-64' : '-translate-x-full lg:translate-x-0',
          !isSidebarOpen && 'lg:w-20'
        ]"
      >
        <div class="p-6 flex items-center justify-between border-b border-white/20">
          <div class="flex items-center space-x-3">
            <span v-if="isSidebarOpen" class="text-xl font-bold">TodoList</span>
          </div>
          
        </div>

        <!-- Menu  -->
        <nav class="flex-1 p-4 space-y-2 overflow-y-auto">
          <router-link
            v-for="item in menuItems"
            :key="item.path"
            :to="item.path"
            @click="isMobileMenuOpen = false"
            class="flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 group hover:bg-white/10"
            :class="[
              $route.path === item.path ? 'bg-white/20 shadow-lg' : '',
              !isSidebarOpen && 'lg:justify-center'
            ]"
          >
            <component :is="item.icon" class="h-6 w-6 flex-shrink-0" />
            <span v-if="isSidebarOpen" class="font-medium lg:block" :class="!isSidebarOpen && 'lg:hidden'">{{ item.name }}</span>
          </router-link>
          
          <!-- tema -->
          <div class="pt-2 mt-2 border-t border-white/20">
            <button
              @click="themeStore.toggleTheme()"
              class="w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 hover:bg-white/10"
              :class="!isSidebarOpen && 'lg:justify-center'"
            >
              <svg v-if="!themeStore.isDark" class="h-6 w-6 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"></path>
              </svg>
              <svg v-else class="h-6 w-6 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"></path>
              </svg>
              <span v-if="isSidebarOpen" class="font-medium lg:block" :class="!isSidebarOpen && 'lg:hidden'">{{ themeStore.isDark ? 'Mode Terang' : 'Mode Gelap' }}</span>
            </button>
          </div>
        </nav>

      </aside>

      <!-- Main Content -->
      <main class="flex-1 overflow-y-auto pt-14 lg:pt-0">
        <router-view />
      </main>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, h } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useThemeStore } from '@/stores/theme'

const route = useRoute()
const router = useRouter()
const isSidebarOpen = ref(true)
const isMobileMenuOpen = ref(false)
const themeStore = useThemeStore()

// Close mobile menu on navigation
router.afterEach(() => {
  isMobileMenuOpen.value = false
})

// Icon Components
const HomeIcon = () => h('svg', { class: 'h-6 w-6', fill: 'none', stroke: 'currentColor', viewBox: '0 0 24 24' }, [
  h('path', { 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'stroke-width': '2', d: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6' })
])

const AllTaskIcon = () => h('svg', { class: 'h-6 w-6', fill: 'none', stroke: 'currentColor', viewBox: '0 0 24 24' }, [
  h('path', { 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'stroke-width': '2', d: 'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2' })
])

const ImportantIcon = () => h('svg', { class: 'h-6 w-6', fill: 'none', stroke: 'currentColor', viewBox: '0 0 24 24' }, [
  h('path', { 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'stroke-width': '2', d: 'M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z' })
])

const CompletedIcon = () => h('svg', { class: 'h-6 w-6', fill: 'none', stroke: 'currentColor', viewBox: '0 0 24 24' }, [
  h('path', { 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'stroke-width': '2', d: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z' })
])

const LogoutIcon = () => h('svg', { class: 'h-6 w-6', fill: 'none', stroke: 'currentColor', viewBox: '0 0 24 24' }, [
  h('path', { 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'stroke-width': '2', d: 'M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1' })
])

const menuItems = [
  { name: 'Beranda', path: '/dashboard/beranda', icon: HomeIcon },
  { name: 'Semua Tugas', path: '/dashboard/semua-task', icon: AllTaskIcon },
  { name: 'Penting', path: '/dashboard/penting', icon: ImportantIcon },
  { name: 'Selesai', path: '/dashboard/selesai', icon: CompletedIcon },
  { name: 'Keluar', path: '/', icon: LogoutIcon }
]
</script>

<style scoped>
/* Custom scrollbar */
::-webkit-scrollbar {
  width: 6px;
}

::-webkit-scrollbar-track {
  background: rgba(255, 255, 255, 0.1);
}

::-webkit-scrollbar-thumb {
  background: rgba(255, 255, 255, 0.3);
  border-radius: 3px;
}

::-webkit-scrollbar-thumb:hover {
  background: rgba(255, 255, 255, 0.5);
}
</style>
