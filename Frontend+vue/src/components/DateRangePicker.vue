<template>
  <div class="date-range-picker">
    <div class="date-group">
      <label for="date-from">Desde:</label>
      <input
        v-model="localFrom"
        id="date-from"
        type="date"
        @change="$emit('update:dateFrom', localFrom)"
      />
    </div>
    <div class="date-group">
      <label for="date-to">Hasta:</label>
      <input
        v-model="localTo"
        id="date-to"
        type="date"
        @change="$emit('update:dateTo', localTo)"
      />
    </div>
    <button @click="resetDates" class="btn btn-clear">Limpiar</button>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'

const props = defineProps({
  dateFrom: String,
  dateTo: String
})

const emit = defineEmits(['update:dateFrom', 'update:dateTo'])

const localFrom = ref(props.dateFrom || '')
const localTo = ref(props.dateTo || '')

watch(() => props.dateFrom, (newVal) => {
  localFrom.value = newVal || ''
})

watch(() => props.dateTo, (newVal) => {
  localTo.value = newVal || ''
})

const resetDates = () => {
  localFrom.value = ''
  localTo.value = ''
  emit('update:dateFrom', '')
  emit('update:dateTo', '')
}
</script>

<style scoped>
.date-range-picker {
  display: flex;
  gap: 1rem;
  align-items: flex-end;
  flex-wrap: wrap;
  padding: 1rem;
  background: white;
  border-radius: 8px;
  margin-bottom: 1.5rem;
}

.date-group {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.date-group label {
  font-weight: 600;
  color: #666;
  font-size: 0.9rem;
}

.date-group input {
  padding: 0.6rem;
  border: 1px solid #ddd;
  border-radius: 6px;
  font-size: 0.95rem;
}

.date-group input:focus {
  outline: none;
  border-color: #667eea;
  box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
}

.btn {
  padding: 0.6rem 1rem;
  border: 1px solid #ddd;
  background: white;
  border-radius: 6px;
  cursor: pointer;
  font-weight: 600;
  transition: all 0.3s;
}

.btn:hover {
  background: #f8f9fa;
  border-color: #999;
}

.btn-clear {
  background: #fee2e2;
  color: #991b1b;
  border-color: #fca5a5;
}

.btn-clear:hover {
  background: #fecaca;
}
</style>
