import { defineStore } from 'pinia'

export const usePostsStore = defineStore('posts', {
  state: () => ({
    posts: [] as any[],
    loading: false,
    error: null as string | null,
  }),

  actions: {
    async fetchPosts() {
      this.loading = true
      this.error = null
      try {
        this.posts = (await $fetch('https://jsonplaceholder.typicode.com/posts')) as any[]
      } catch (e: any) {
        this.error = e?.message ?? 'Failed to load posts'
      } finally {
        this.loading = false
      }
    },
  },
})
