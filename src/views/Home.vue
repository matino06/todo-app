<template>
  <div class="home">
    <h1>{{ title }}</h1>
    <AddTask @add-task="handleAddTask" />

    <h2>Lista zadataka (gotovih: {{ completedTasks }})</h2>
    <ul>
      <TaskItem v-for="task in tasks" :key="task.id" :task="task" @toggle="handleToggle" />
    </ul>
  </div>
</template>

<script>
import { ref, computed, onMounted } from 'vue'
import { useTasksStore } from '../stores/tasks.js'
import AddTask from '../components/AddTask.vue'
import TaskItem from '../components/TaskItem.vue'

export default {
  name: 'HomeView',
  components: { AddTask, TaskItem },

  setup() {
    const title = ref('Mini To-Do aplikacija')

    const tasksStore = useTasksStore()

    onMounted(() => {
      tasksStore.fetchTasks()
    })

    const tasks = computed(() => tasksStore.tasks)
    const completedTasks = computed(() => tasksStore.completedTasks)

    const handleAddTask = (newTitle) => tasksStore.addTask(newTitle)
    const handleToggle = (id) => tasksStore.toggleTask(id)

    return {
      title,
      tasks,
      completedTasks,
      handleAddTask,
      handleToggle,
    }
  },
}
</script>

<style scoped>
.home {
  padding: 20px;
}

button {
  margin-bottom: 10px;
}
</style>
