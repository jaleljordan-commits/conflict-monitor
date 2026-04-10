<template>
  <div class="search-bar">
    <input
      v-model="modelValue"
      :placeholder="placeholder"
      type="text"
      class="search-input"
      @input="$emit('update:modelValue', $event.target.value)"
    />
    <span v-if="modelValue" class="clear-btn" @click="$emit('update:modelValue', '')">✕</span>
  </div>
</template>

<script setup>
defineProps({
  modelValue: String,
  placeholder: {
    type: String,
    default: 'Search...'
  }
})

defineEmits(['update:modelValue'])
</script>

<style scoped>
.search-bar {
  position: relative;
  margin-bottom: 1.5rem;
}

.search-input {
  width: 100%;
  padding: 0.75rem 2.5rem 0.75rem 1rem;
  border: 2px solid #ddd;
  border-radius: 8px;
  font-size: 1rem;
  transition: border-color 0.3s, box-shadow 0.3s;
}

.search-input:focus {
  outline: none;
  border-color: #667eea;
  box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
}

.clear-btn {
  position: absolute;
  right: 1rem;
  top: 50%;
  transform: translateY(-50%);
  cursor: pointer;
  font-weight: bold;
  color: #999;
  transition: color 0.3s;
}

.clear-btn:hover {
  color: #333;
}
</style>
