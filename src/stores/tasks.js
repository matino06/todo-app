import { defineStore } from 'pinia'

const mockTasks = [
    { id: 1, title: 'Prvi zadatak', done: false },
    { id: 2, title: 'Drugi zadatak', done: true },
]

export const useTasksStore = defineStore('tasks', {
    state: () => ({
        tasks: [],
    }),

    actions: {
        async fetchTasks() {
            return new Promise((resolve) => {
                setTimeout(() => {
                    this.tasks = mockTasks
                    resolve()
                }, 1000)
            })
        },

        addTask(title) {
            const newTask = {
                id: this.tasks.length + 1,
                title,
                done: false,
            }
            this.tasks.push(newTask)
        },

        toggleTask(id) {
            const task = this.tasks.find((t) => t.id === id)
            if (task) task.done = !task.done
        },
    },

    getters: {
        completedTasks: (state) => state.tasks.filter((t) => t.done).length,
    },
})
