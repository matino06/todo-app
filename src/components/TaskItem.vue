<template>
  <li>
    <input type="checkbox" :checked="task.done" @change="$emit('toggle', task.id)" />
    {{ task.title }}
  </li>
</template>

<script>
export default {
  name: 'TaskItem',
  props: ['task'],
}
</script>

<style scoped>
li {
  margin-bottom: 5px;
}
</style>
