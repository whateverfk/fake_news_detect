<template>
  <Transition name="fade">
    <div v-if="result" class="result-card" :class="isFake ? 'result-card--fake' : 'result-card--real'">
      <!-- Badge -->
      <div class="result-badge-row">
        <span class="result-badge" :class="isFake ? 'badge--fake' : 'badge--real'">
          <span class="badge-icon">{{ isFake ? '⚠️' : '✅' }}</span>
          {{ result.label === 'FAKE' ? 'Tin Giả' : 'Tin Thật' }}
        </span>
        <span class="result-confidence">
          Độ tin cậy: <strong>{{ result.confidence.toFixed(1) }}%</strong>
        </span>
      </div>

      <!-- Divider -->
      <hr class="result-divider" />

      <!-- Probability bars -->
      <div class="result-bars">
        <ConfidenceBar
          label="Xác suất Tin Giả"
          :value="result.probability_fake"
          color="#ef4444"
        />
        <ConfidenceBar
          label="Xác suất Tin Thật"
          :value="result.probability_real"
          color="#22c55e"
        />
      </div>

      <!-- Interpretation hint -->
      <p class="result-hint">
        <span v-if="isFake">
          🔍 Mô hình dự đoán đây có khả năng là <strong>tin giả</strong>. Hãy kiểm chứng từ các nguồn uy tín.
        </span>
        <span v-else>
          ✔️ Mô hình dự đoán đây có khả năng là <strong>tin thật</strong>. Nội dung phù hợp với đặc trưng ngôn ngữ trung thực.
        </span>
      </p>

      <!-- Chunk info banner -->
      <div v-if="result.total_chunks > 1" class="chunk-info">
        📄 Văn bản đã được chia thành <strong>{{ result.total_chunks }}</strong> đoạn để phân tích.
      </div>

      <!-- Toggle chi tiết -->
      <div v-if="result.chunk_details?.length > 1" class="chunk-section">
        <button class="btn btn-ghost chunk-toggle" @click="showChunks = !showChunks">
          {{ showChunks ? '🔼 Ẩn chi tiết' : '🔽 Xem chi tiết từng đoạn' }}
        </button>
        
        <Transition name="slide">
          <div v-if="showChunks" class="chunk-list">
            <ChunkDetailCard 
              v-for="chunk in sortedChunks" 
              :key="chunk.chunk_index" 
              :chunk="chunk" 
            />
          </div>
        </Transition>
      </div>
    </div>
  </Transition>
</template>

<script setup>
import { ref, computed } from 'vue'
import ConfidenceBar from './ConfidenceBar.vue'
import ChunkDetailCard from './ChunkDetailCard.vue'

const props = defineProps({
  result: {
    type: Object,
    default: null,
    // Shape: { label, confidence, probability_fake, probability_real }
  },
})

const isFake = computed(() => props.result?.label === 'FAKE')

const showChunks = ref(false)

// Sắp xếp theo % giả giảm dần để đoạn đáng ngờ nhất lên đầu
const sortedChunks = computed(() => {
  if (!props.result?.chunk_details) return []
  return [...props.result.chunk_details].sort(
    (a, b) => b.probability_fake - a.probability_fake
  )
})
</script>

<style scoped>
.result-card {
  border-radius: var(--radius-lg);
  border: 1.5px solid;
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 1.1rem;
}

.result-card--fake {
  background: var(--color-fake-bg);
  border-color: var(--color-fake-border);
}

.result-card--real {
  background: var(--color-real-bg);
  border-color: var(--color-real-border);
}

/* Badge row */
.result-badge-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 0.75rem;
}

.result-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.4rem 1rem;
  border-radius: 99px;
  font-size: 1rem;
  font-weight: 700;
  letter-spacing: 0.01em;
}

.badge--fake {
  background: var(--color-fake);
  color: #fff;
}

.badge--real {
  background: var(--color-real);
  color: #fff;
}

.badge-icon {
  font-size: 1.1rem;
}

.result-confidence {
  font-size: 0.9rem;
  color: var(--color-text-muted);
}

.result-confidence strong {
  color: var(--color-text);
  font-size: 1rem;
}

/* Divider */
.result-divider {
  border: none;
  border-top: 1px solid var(--color-border);
}

/* Bars */
.result-bars {
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
}

/* Hint */
.result-hint {
  font-size: 0.85rem;
  color: var(--color-text-muted);
  line-height: 1.6;
}

.result-hint strong {
  color: var(--color-text);
}

/* Fade transition */
.fade-enter-active {
  transition: opacity 0.4s ease, transform 0.4s ease;
}

.fade-enter-from {
  opacity: 0;
  transform: translateY(10px);
}

/* Chunk details */
.chunk-info {
  background: var(--color-surface-alt);
  padding: 0.75rem 1rem;
  border-radius: var(--radius-sm);
  font-size: 0.9rem;
  color: var(--color-text);
  border: 1px dashed var(--color-border);
}

.chunk-section {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.chunk-toggle {
  align-self: flex-start;
  font-size: 0.9rem;
  padding: 0.5rem 0.75rem;
}

.chunk-list {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  max-height: 400px;
  overflow-y: auto;
  padding-right: 0.5rem;
}

/* Scrollbar cho chunk list */
.chunk-list::-webkit-scrollbar {
  width: 6px;
}
.chunk-list::-webkit-scrollbar-track {
  background: var(--color-surface-alt);
  border-radius: 99px;
}
.chunk-list::-webkit-scrollbar-thumb {
  background: var(--color-border);
  border-radius: 99px;
}

/* Slide transition */
.slide-enter-active,
.slide-leave-active {
  transition: all 0.3s ease;
  max-height: 400px;
  opacity: 1;
}
.slide-enter-from,
.slide-leave-to {
  max-height: 0;
  opacity: 0;
  overflow: hidden;
}
</style>
