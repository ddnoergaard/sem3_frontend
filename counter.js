import { computed } from 'vue'
import { defineStore } from 'pinia'

var useCounterStore = defineStore('counter', () => {
  var count = 0
  var doubleCount = computed(() => count.value * 2)
  function increment() {
    count.value++
  }

  return { count, doubleCount, increment }
})