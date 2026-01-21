<template>
  <li>
    <input type="checkbox" :checked="task.done" @change="$emit('toggle', task.id)" />

    <RouterLink :to="`/tasks/${task.id}`">
      {{ task.title }}
    </RouterLink>
  </li>
</template>

<script>
import { RouterLink } from 'vue-router'

export default {
  name: 'TaskItem',
  components: {
    RouterLink,
  },
  props: ['task'],
}
</script>

<style scoped>
li {
  list-style: none;
  display: flex;
  align-items: center;
  padding: 10px;
  border-radius: 8px;
  margin-bottom: 8px;
  background: #f9f9f9;
}

a {
  margin-left: 10px;
  color: #333;
  text-decoration: none;
  font-weight: 500;
}

a:hover {
  text-decoration: underline;
}

input {
  cursor: pointer;
}
</style>
