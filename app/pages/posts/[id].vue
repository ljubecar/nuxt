<script setup>
const route = useRoute()
const id = route.params.id

const {
  data: post,
} = await useFetch(`https://jsonplaceholder.typicode.com/posts/${id}`, {
  key: `post-${id}`,
})

const {
  data: comments,
  pending: commentsPending,
  error: commentsError,
} = await useFetch(`https://jsonplaceholder.typicode.com/posts/${id}/comments`, {
  key: `comments-${id}`,
})
</script>

<template>
  <main style="max-width: 800px; margin: 40px auto;">
    <NuxtLink to="/posts">
      <button style="cursor: pointer;font-size: 18px;">Back</button>
    </NuxtLink>

    <div>

    <h1 style="font-size: 24px;">Post</h1>

    <p style="font-weight: bold;" >{{ post?.title }}</p>
    <p>{{ post?.body }}</p>
    </div>

  <div>
    <h1 style="font-size: 24px;">Comments</h1>

    <p v-if="commentsPending">Loading comments...</p>
    <p v-else-if="commentsError">Error loading comments</p>

    <table v-else style="width: 100%; border-collapse: collapse;">
      <thead>
        <tr>
          <th>Name</th>
          <th>Text</th>
        </tr>
      </thead>

      <tbody>
        <tr v-for="c in comments" :key="c.id">
          <td style="padding: 8px;">{{ c.name }}</td>
          <td style="padding: 8px;">{{ c.body }}</td>
        </tr>
      </tbody>
    </table>
  </div>
  </main>
</template>

