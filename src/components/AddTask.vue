<template>
  <div class="add-task">
    <input v-model="taskTitle" placeholder="Unesi novi zadatak" />
    <button @click="addTask">Dodaj zadatak</button>
  </div>
</template>

<script>
export default {
  name: 'AddTask',

  data() {
    return {
      taskTitle: '',
    }
  },

  methods: {
    addTask() {
      if (!this.taskTitle) return
      this.$emit('add-task', this.taskTitle)
      this.taskTitle = ''
    },
  },
}
</script>

<style scoped>
.add-task {
  margin-top: 20px;
}

input {
  padding: 5px;
  margin-right: 5px;
}
</style>
