<template>
  <div>
    <h1>Detalji zadatka</h1>

    <p v-if="task">
      ID: {{ task.id }} <br />
      Naziv: {{ task.title }} <br />
      Gotov: {{ task.done }}
    </p>

    <p v-else>Zadatak ne postoji.</p>
  </div>
</template>

<script>
import { computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { useTasksStore } from '../stores/tasks'

export default {
  name: 'TaskDetailView',

  setup() {
    const route = useRoute()

    const tasksStore = useTasksStore()
    onMounted(() => {
      tasksStore.fetchTasks()
    })

    const task = computed(() => {
      return tasksStore.tasks.find((t) => t.id === Number(route.params.id))
    })

    return { task }
  },
}
</script>

<style scoped>
div {
  background: white;
  padding: 24px;
  max-width: 650px;
  margin: 30px auto;
  border-radius: 12px;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.05);
}

p {
  line-height: 1.6;
}
</style>
