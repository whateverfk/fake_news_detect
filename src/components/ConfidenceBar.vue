<template>
  <div class="bar-wrapper">
    <div class="bar-header">
      <span class="bar-label">{{ label }}</span>
      <span class="bar-value" :style="{ color: color }">{{ value.toFixed(1) }}%</span>
    </div>
    <div class="bar-track">
      <div
        class="bar-fill"
        :style="{
          width: animatedWidth + '%',
          background: color,
        }"
      ></div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue'

const props = defineProps({
  label: { type: String, required: true },
  value: { type: Number, required: true },   // 0–100
  color: { type: String, default: '#2563eb' },
})

const animatedWidth = ref(0)

const animate = () => {
  animatedWidth.value = 0
  setTimeout(() => {
    animatedWidth.value = props.value
  }, 50)
}

onMounted(animate)
watch(() => props.value, animate)
</script>

<style scoped>
.bar-wrapper {
  display: flex;
  flex-direction: column;
  gap: 0.375rem;
}

.bar-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.bar-label {
  font-size: 0.875rem;
  font-weight: 500;
  color: var(--color-text-muted);
}

.bar-value {
  font-size: 0.9rem;
  font-weight: 700;
}

.bar-track {
  height: 10px;
  background: var(--color-border-light);
  border-radius: 99px;
  overflow: hidden;
}

.bar-fill {
  height: 100%;
  border-radius: 99px;
  transition: width 0.7s cubic-bezier(0.4, 0, 0.2, 1);
}
</style>
