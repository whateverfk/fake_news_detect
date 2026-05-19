<template>
  <form class="news-form" @submit.prevent="handleSubmit">
    <!-- Title input -->
    <div class="form-group">
      <label for="news-title" class="form-label">
        Tiêu đề bài báo
        <span class="form-label-hint">(tuỳ chọn)</span>
      </label>
      <input
        id="news-title"
        v-model="title"
        type="text"
        class="form-input"
        placeholder="Nhập tiêu đề bài báo..."
        :disabled="loading"
        maxlength="500"
      />
    </div>

    <!-- Content textarea -->
    <div class="form-group">
      <label for="news-content" class="form-label">
        Nội dung bài báo
        <span class="form-label-required">*</span>
      </label>
      <textarea
        id="news-content"
        v-model="content"
        class="form-textarea"
        :class="{ 'form-textarea--error': contentError }"
        placeholder="Dán nội dung bài báo cần kiểm tra vào đây..."
        rows="10"
        :disabled="loading"
        @input="contentError = false"
      ></textarea>
      <p v-if="contentError" class="form-error">{{ contentError }}</p>
      <p class="form-hint">{{ content.length }} ký tự — Tối thiểu 20 ký tự</p>
    </div>

    <!-- Actions -->
    <div class="form-actions">
      <button type="submit" class="btn btn-primary btn-analyze" :disabled="loading">
        <span v-if="!loading">🔍 Phân Tích</span>
        <span v-else>⏳ Đang xử lý...</span>
      </button>
      <button
        v-if="content || title"
        type="button"
        class="btn btn-ghost"
        :disabled="loading"
        @click="reset"
      >
        Xoá trắng
      </button>
    </div>
  </form>
</template>

<script setup>
import { ref } from 'vue'

const emit = defineEmits(['submit'])

const props = defineProps({
  loading: {
    type: Boolean,
    default: false,
  },
})

const title = ref('')
const content = ref('')
const contentError = ref('')

const handleSubmit = () => {
  if (!content.value.trim()) {
    contentError.value = 'Vui lòng nhập nội dung bài báo.'
    return
  }
  if (content.value.trim().length < 20) {
    contentError.value = 'Nội dung quá ngắn, cần ít nhất 20 ký tự.'
    return
  }
  emit('submit', {
    title: title.value.trim(),
    content: content.value.trim(),
  })
}

const reset = () => {
  title.value = ''
  content.value = ''
  contentError.value = ''
  emit('submit', null) // signal parent to clear result
}
</script>

<style scoped>
.news-form {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}

/* Form Group */
.form-group {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
}

/* Label */
.form-label {
  font-size: 0.9rem;
  font-weight: 600;
  color: var(--color-text);
  display: flex;
  align-items: center;
  gap: 0.3rem;
}

.form-label-hint {
  font-size: 0.78rem;
  font-weight: 400;
  color: var(--color-text-light);
}

.form-label-required {
  color: var(--color-fake);
  font-size: 0.85rem;
}

/* Input */
.form-input,
.form-textarea {
  width: 100%;
  padding: 0.65rem 0.875rem;
  border: 1.5px solid var(--color-border);
  border-radius: var(--radius-sm);
  font-family: var(--font-sans);
  font-size: 0.9375rem;
  color: var(--color-text);
  background: var(--color-surface);
  outline: none;
  transition: border-color var(--transition), box-shadow var(--transition);
  resize: none;
}

.form-input::placeholder,
.form-textarea::placeholder {
  color: var(--color-text-light);
}

.form-input:focus,
.form-textarea:focus {
  border-color: var(--color-primary);
  box-shadow: 0 0 0 3px rgb(37 99 235 / 0.12);
}

.form-input:disabled,
.form-textarea:disabled {
  background: var(--color-surface-alt);
  opacity: 0.7;
}

.form-textarea--error {
  border-color: var(--color-fake) !important;
  box-shadow: 0 0 0 3px rgb(239 68 68 / 0.1) !important;
}

/* Hint & error */
.form-hint {
  font-size: 0.78rem;
  color: var(--color-text-light);
  text-align: right;
}

.form-error {
  font-size: 0.82rem;
  color: var(--color-fake);
  font-weight: 500;
}

/* Actions */
.form-actions {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  flex-wrap: wrap;
}

.btn-analyze {
  padding: 0.7rem 1.75rem;
  font-size: 1rem;
}
</style>
