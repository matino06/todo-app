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
  background: white;
  padding: 24px;
  max-width: 650px;
  margin: 30px auto;
  border-radius: 12px;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.05);
}

h1 {
  margin-top: 0;
}

button {
  padding: 8px 14px;
  border: none;
  border-radius: 8px;
  background: #42b983;
  color: white;
  font-weight: 600;
  cursor: pointer;
}

button:hover {
  opacity: 0.9;
}
</style>
