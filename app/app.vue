<template>
  <div style="font-family: system-ui;">
    <nav
      style="
        display: flex;
        gap: 16px;
        padding: 16px 24px;
        border-bottom: 1px solid #ddd;
      "
    >
      <NuxtLink to="/" style="text-decoration: underline;">Home</NuxtLink>
      <NuxtLink to="/posts" style="text-decoration: underline;">Posts</NuxtLink>
    </nav>

    <main style="max-width: 800px; margin: 40px auto;">
      <NuxtPage />
    </main>
  </div>
</template>
