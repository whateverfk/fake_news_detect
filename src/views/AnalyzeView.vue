<template>
  <main class="analyze-view container section">
    <div class="analyze-layout">
      <!-- Cột trái: Form nhập liệu -->
      <div class="analyze-form">
        <div class="page-header">
          <h1 class="page-title">Kiểm tra Tin Mới</h1>
          <p class="page-desc">
            Nhập hoặc dán nội dung bài báo bạn muốn kiểm tra. Tiêu đề không bắt buộc nhưng giúp tăng độ chính xác.
          </p>
        </div>

        <div class="card p-card">
          <NewsForm :loading="loading" @submit="handleAnalyze" />
        </div>
      </div>

      <!-- Cột phải: Kết quả -->
      <div class="analyze-result">
        <div class="page-header sticky-header">
          <h2 class="page-title">Kết quả Phân Tích</h2>
        </div>

        <div class="result-container">
          <Transition name="fade" mode="out-in">
            <!-- Trạng thái trống (chưa nhập) -->
            <div v-if="!loading && !result" class="empty-state">
              <div class="empty-icon">📰</div>
              <p class="empty-text">Kết quả phân tích sẽ hiển thị ở đây.</p>
            </div>

            <!-- Đang loading -->
            <div v-else-if="loading" class="card p-card loading-state">
              <LoadingSpinner label="AI đang phân tích nội dung..." />
            </div>

            <!-- Có lỗi -->
            <div v-else-if="error" class="card p-card error-state">
              <div class="error-icon">❌</div>
              <p class="error-text">{{ error }}</p>
              <button class="btn btn-ghost mt-3" @click="error = null">Thử lại</button>
            </div>

            <!-- Kết quả thành công -->
            <div v-else-if="result" class="result-content">
              <ResultCard :result="result" />
            </div>
          </Transition>
        </div>
      </div>
    </div>
  </main>
</template>

<script setup>
import { ref } from 'vue'
import NewsForm from '@/components/NewsForm.vue'
import ResultCard from '@/components/ResultCard.vue'
import LoadingSpinner from '@/components/LoadingSpinner.vue'
import { analyzeNews } from '@/services/api'

const loading = ref(false)
const result = ref(null)
const error = ref(null)

const handleAnalyze = async (payload) => {
  // Nếu payload null -> reset
  if (!payload) {
    result.value = null
    error.value = null
    return
  }

  loading.value = true
  result.value = null
  error.value = null

  try {
    const data = await analyzeNews(payload.content, payload.title)
    result.value = data
  } catch (err) {
    console.error('Lỗi khi phân tích:', err)
    error.value = err.response?.data?.detail 
      || err.message 
      || 'Có lỗi xảy ra khi kết nối máy chủ. Vui lòng thử lại.'
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.analyze-view {
  min-height: calc(100vh - 64px - 100px); /* header - footer */
}

.analyze-layout {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2.5rem;
  align-items: start;
}

@media (max-width: 860px) {
  .analyze-layout {
    grid-template-columns: 1fr;
    gap: 3rem;
  }
}

.page-header {
  margin-bottom: 1.5rem;
}

.sticky-header {
  position: sticky;
  top: 80px;
  background: var(--color-bg);
  z-index: 10;
  padding-bottom: 0.5rem;
}

.page-title {
  font-size: 1.4rem;
  margin-bottom: 0.5rem;
}

.page-desc {
  font-size: 0.95rem;
  color: var(--color-text-muted);
}

.p-card {
  padding: 1.5rem;
}

/* Empty State */
.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  padding: 4rem 2rem;
  background: var(--color-surface);
  border: 1px dashed var(--color-border);
  border-radius: var(--radius-lg);
  color: var(--color-text-light);
  text-align: center;
}

.empty-icon {
  font-size: 3rem;
  opacity: 0.5;
}

/* Error state */
.error-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 0.5rem;
}

.error-icon {
  font-size: 2rem;
  margin-bottom: 0.5rem;
}

.error-text {
  color: var(--color-fake);
  font-weight: 500;
}

.mt-3 {
  margin-top: 1rem;
}
</style>
