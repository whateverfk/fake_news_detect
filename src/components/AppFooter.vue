<template>
  <footer class="footer">
    <div class="container footer-inner">
      <p class="footer-brand">🛡️ <strong>FakeShield</strong></p>
      <p class="footer-note">Hệ thống phát hiện tin giả sử dụng Deep Learning · CNN-LSTM</p>
      <p class="footer-copy">© {{ year }} — Đồ án tốt nghiệp</p>
    </div>
  </footer>
</template>

<script setup>
const year = new Date().getFullYear()
</script>

<style scoped>
.footer {
  background: var(--color-surface);
  border-top: 1px solid var(--color-border);
  padding-block: 2rem;
  margin-top: auto;
}

.footer-inner {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.35rem;
  text-align: center;
}

.footer-brand {
  font-size: 1rem;
  font-weight: 600;
  color: var(--color-text);
}

.footer-brand strong {
  color: var(--color-primary);
}

.footer-note {
  font-size: 0.825rem;
  color: var(--color-text-muted);
}

.footer-copy {
  font-size: 0.775rem;
  color: var(--color-text-light);
}
</style>
