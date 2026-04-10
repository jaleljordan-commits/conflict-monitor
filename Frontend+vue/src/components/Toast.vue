<template>
  <div v-if="show" class="toast" :class="type">
    <div class="toast-content">
      <span class="toast-icon">{{ getIcon(type) }}</span>
      <span class="toast-message">{{ message }}</span>
    </div>
    <button @click="close" class="toast-close">✕</button>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'

const props = defineProps({
  message: {
    type: String,
    required: true
  },
  type: {
    type: String,
    enum: ['success', 'error', 'warning', 'info'],
    default: 'info'
  },
  duration: {
    type: Number,
    default: 3000
  },
  visible: {
    type: Boolean,
    default: true
  }
})

const emit = defineEmits(['close'])

const show = ref(props.visible)

watch(() => props.visible, (newVal) => {
  show.value = newVal
  if (newVal && props.duration > 0) {
    setTimeout(() => {
      show.value = false
      emit('close')
    }, props.duration)
  }
})

const close = () => {
  show.value = false
  emit('close')
}

const getIcon = (type) => {
  const icons = {
    success: '✅',
    error: '❌',
    warning: '⚠️',
    info: 'ℹ️'
  }
  return icons[type]
}
</script>

<style scoped>
.toast {
  position: fixed;
  bottom: 2rem;
  right: 2rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 1rem 1.5rem;
  border-radius: 8px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.2);
  animation: slideIn 0.3s ease-out;
  z-index: 2000;
  max-width: 400px;
}

@keyframes slideIn {
  from {
    transform: translateX(400px);
    opacity: 0;
  }
  to {
    transform: translateX(0);
    opacity: 1;
  }
}

.toast.success {
  background: #dcfce7;
  color: #166534;
  border-left: 4px solid #22c55e;
}

.toast.error {
  background: #fee2e2;
  color: #991b1b;
  border-left: 4px solid #ef4444;
}

.toast.warning {
  background: #fef3c7;
  color: #78350f;
  border-left: 4px solid #f59e0b;
}

.toast.info {
  background: #dbeafe;
  color: #1e40af;
  border-left: 4px solid #3b82f6;
}

.toast-content {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.toast-icon {
  font-size: 1.3rem;
}

.toast-message {
  font-weight: 500;
}

.toast-close {
  background: none;
  border: none;
  cursor: pointer;
  font-size: 1.2rem;
  opacity: 0.7;
  transition: opacity 0.3s;
  padding: 0;
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.toast-close:hover {
  opacity: 1;
}

@media (max-width: 768px) {
  .toast {
    bottom: 1rem;
    right: 1rem;
    left: 1rem;
    max-width: none;
  }
}
</style>
