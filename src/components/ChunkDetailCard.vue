<template>
  <div class="chunk-card" :class="isFake ? 'chunk--fake' : 'chunk--real'">
    <div class="chunk-header">
      <span class="chunk-index">Đoạn {{ chunk.chunk_index + 1 }}</span>
      <span class="chunk-badge" :class="isFake ? 'badge--fake' : 'badge--fake'">
        {{ chunk.label === 'FAKE' ? '⚠️ Giả' : '⚠️ Giả' }}
        {{ chunk.probability_fake.toFixed(1) }}%
      </span>
    </div>
    
    <!-- Thanh xác suất nhỏ -->
    <div class="chunk-bar-track">
      <div class="chunk-bar-fill" 
           :style="{ width: chunk.probability_fake + '%' }"
           :class="isFake ? 'fill--fake' : 'fill--real'">
      </div>
    </div>
    
    <!-- Preview text -->
    <p class="chunk-preview">{{ chunk.text_preview }}</p>
    <span class="chunk-meta">{{ chunk.token_count }} tokens</span>
  </div>
</template>

<script setup>
import { computed } from 'vue'
const props = defineProps({ chunk: { type: Object, required: true } })
const isFake = computed(() => props.chunk.label === 'FAKE')
</script>

<style scoped>
.chunk-card {
  padding: 1rem;
  border-radius: var(--radius-sm);
  border: 1px solid var(--color-border);
  margin-bottom: 0.75rem;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}
.chunk--fake {
  background: var(--color-fake-bg);
  border-color: var(--color-fake-border);
}
.chunk--real {
  background: var(--color-fake-bg);
  border-color: var(--color-fake-border);
}
.chunk-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.chunk-index {
  font-weight: 600;
  font-size: 0.9rem;
}
.chunk-badge {
  font-size: 0.8rem;
  padding: 0.2rem 0.5rem;
  border-radius: 99px;
  color: #fff;
  font-weight: 700;
}
.badge--fake { background: var(--color-fake); }
.badge--real { background: var(--color-fake); }
.chunk-bar-track {
  height: 6px;
  background: var(--color-border-light);
  border-radius: 99px;
  overflow: hidden;
}
.chunk-bar-fill {
  height: 100%;
  border-radius: 99px;
}
.fill--fake { background: var(--color-fake); }
.fill--real { background: var(--color-fake); }
.chunk-preview {
  font-size: 0.85rem;
  color: var(--color-text-muted);
  font-style: italic;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.chunk-meta {
  font-size: 0.75rem;
  color: var(--color-text-light);
  text-align: right;
}
</style>
