<template>
  <div class="home">
    <h1>{{ title }}</h1>

    <p>Broj posjeta: {{ counter }}</p>
    <button @click="increaseCounter">Povećaj</button>

    <AddTask @add-task="handleAddTask" />

    <h2>Lista zadataka (gotovih: {{ completedTasks }})</h2>
    <ul>
      <TaskItem v-for="task in tasks" :key="task.id" :task="task" @toggle="handleToggle" />
    </ul>
  </div>
</template>

<script>
import AddTask from '../components/AddTask.vue'
import TaskItem from '../components/TaskItem.vue'

export default {
  name: 'HomeView',
  components: { AddTask, TaskItem },
  data() {
    return {
      title: 'Mini To-Do aplikacija',
      counter: 0,
      tasks: [
        { id: 1, title: 'Prvi zadatak', done: false },
        { id: 2, title: 'Drugi zadatak', done: true },
      ],
    }
  },
  methods: {
    increaseCounter() {
      this.counter++
    },

    handleAddTask(newTitle) {
      const newTask = {
        id: this.tasks.length + 1,
        title: newTitle,
        done: false,
      }
      this.tasks.push(newTask)
    },

    handleToggle(id) {
      const task = this.tasks.find((t) => t.id === id)
      if (task) task.done = !task.done
    },
  },
  computed: {
    completedTasks() {
      return this.tasks.filter((t) => t.done).length
    },
  },
}
</script>
