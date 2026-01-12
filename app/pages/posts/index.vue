<script setup>
const postsStore = usePostsStore()

await postsStore.fetchPosts()

const posts = computed(() => postsStore.posts)
</script>

<template>
  <section>
    <h1 style="font-size: 32px;">Posts</h1>

    <p v-if="postsStore.loading">Loading...</p>
    <p v-else-if="postsStore.error">
      {{ postsStore.error }}
    </p>
    <table v-else style="width: 100%; border-collapse: collapse;">
      <thead>
        <tr>
          <th style="text-align: center;">
            Title
          </th>
          <th>
            Action
          </th>
        </tr>
      </thead>

      <tbody>
        <tr v-for="p in posts" :key="p.id">
          <td style="padding: 8px;">{{ p.title }}</td>
          <td style="padding: 8px; text-align: center;">
            <NuxtLink :to="`/posts/${p.id}`">
              <button style="cursor: pointer;">Details</button>
            </NuxtLink>
          </td>
        </tr>
      </tbody>
    </table>
  </section>
</template>

