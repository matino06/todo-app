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
      this.taskTitle = ref('')
    },
  },
}
</script>

<style scoped>
.add-task {
  display: flex;
  gap: 10px;
  margin: 20px 0;
}

input {
  flex: 1;
  padding: 10px;
  border-radius: 8px;
  border: 1px solid #ddd;
}

button {
  background: #42b983;
  color: white;
  border: none;
  padding: 10px 14px;
  border-radius: 8px;
  cursor: pointer;
}

button:hover {
  opacity: 0.9;
}
</style>
