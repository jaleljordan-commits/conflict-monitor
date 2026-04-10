<template>
  <div class="pagination">
    <button :disabled="currentPage === 1" @click="previousPage" class="btn btn-nav">
      ← Anterior
    </button>

    <div class="page-info">
      Página {{ currentPage }} de {{ totalPages }}
    </div>

    <button :disabled="currentPage === totalPages" @click="nextPage" class="btn btn-nav">
      Siguiente →
    </button>
  </div>
</template>

<script setup>
import { defineProps, defineEmits, computed } from 'vue'

const props = defineProps({
  currentPage: {
    type: Number,
    default: 1
  },
  itemsPerPage: {
    type: Number,
    default: 10
  },
  totalItems: {
    type: Number,
    required: true
  }
})

const emit = defineEmits(['update:currentPage'])

const totalPages = computed(() => {
  return Math.ceil(props.totalItems / props.itemsPerPage)
})

const previousPage = () => {
  if (props.currentPage > 1) {
    emit('update:currentPage', props.currentPage - 1)
  }
}

const nextPage = () => {
  if (props.currentPage < totalPages.value) {
    emit('update:currentPage', props.currentPage + 1)
  }
}
</script>

<style scoped>
.pagination {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 1rem;
  margin-top: 2rem;
  padding: 1.5rem;
  background: white;
  border-radius: 8px;
}

.page-info {
  color: #666;
  font-weight: 600;
  min-width: 150px;
  text-align: center;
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

.btn:hover:not(:disabled) {
  background: #667eea;
  color: white;
  border-color: #667eea;
}

.btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
</style>
