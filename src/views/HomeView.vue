<template>
  <main class="home">
    <!-- Hero -->
    <section class="hero section">
      <div class="container hero-inner">
        <div class="hero-content">
          <span class="hero-tag">🤖 AI · Deep Learning · CNN-LSTM</span>
          <h1 class="hero-title">
            Phát hiện <span class="highlight">Tin Giả</span><br />
            bằng Trí Tuệ Nhân Tạo
          </h1>
          <p class="hero-desc">
            Hệ thống phân tích nội dung bài báo tiếng Việt và đưa ra dự đoán
            <em>Tin Giả / Tin Thật</em> dựa trên mô hình học sâu CNN-LSTM đã được huấn luyện.
          </p>
          <div class="hero-actions">
            <RouterLink to="/analyze" class="btn btn-primary btn-hero">
              🔍 Bắt Đầu Phân Tích
            </RouterLink>
          </div>
        </div>

        <!-- Illustration badge -->
        <div class="hero-visual">
          <div class="visual-card">
            <div class="vc-rows">
              <div class="vc-row fake">
                <span class="vc-dot"></span>
                <span class="vc-label">Tin Giả</span>
                <span class="vc-pct">94.2%</span>
                <div class="vc-bar"><div class="vc-fill" style="width:94%"></div></div>
              </div>
              <div class="vc-row real">
                <span class="vc-dot"></span>
                <span class="vc-label">Tin Thật</span>
                <span class="vc-pct">5.8%</span>
                <div class="vc-bar"><div class="vc-fill" style="width:6%"></div></div>
              </div>
            </div>
            <div class="vc-footer">
              <span class="badge--fake vc-badge">⚠️ FAKE</span>
              <span class="vc-conf">Tin cậy: 94.2%</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Features -->
    <section class="features section" style="padding-top:0">
      <div class="container">
        <h2 class="section-title">Tính năng nổi bật</h2>
        <div class="features-grid">
          <div v-for="f in features" :key="f.title" class="card feature-card">
            <span class="feature-icon">{{ f.icon }}</span>
            <h3 class="feature-title">{{ f.title }}</h3>
            <p class="feature-desc">{{ f.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="cta-section section">
      <div class="container">
        <div class="cta-box card">
          <p class="cta-title">Sẵn sàng kiểm tra một bài báo?</p>
          <RouterLink to="/analyze" class="btn btn-primary">
            🚀 Đi đến trang Phân Tích
          </RouterLink>
        </div>
      </div>
    </section>
  </main>
</template>

<script setup>
import { RouterLink } from 'vue-router'

const features = [
  {
    icon: '⚡',
    title: 'Phân tích nhanh',
    desc: 'Kết quả trả về trong vài giây, pipeline xử lý tự động hoàn toàn.',
  },
  {
    icon: '🧠',
    title: 'Mô hình CNN-LSTM',
    desc: 'Kết hợp mạng tích chập và bộ nhớ ngắn dài hạn để hiểu ngữ nghĩa văn bản.',
  },
  {
    icon: '📊',
    title: 'Kết quả minh bạch',
    desc: 'Hiển thị xác suất tin giả / tin thật chi tiết để người dùng tự đánh giá.',
  },
  {
    icon: '🇻🇳',
    title: 'Tiếng Việt',
    desc: 'Hỗ trợ phân đoạn từ tiếng Việt với thư viện underthesea chuyên biệt.',
  },
]
</script>

<style scoped>
/* Hero */
.hero {
  background: linear-gradient(135deg, #eff6ff 0%, #f8fafc 60%);
  border-bottom: 1px solid var(--color-border);
}

.hero-inner {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 3rem;
  align-items: center;
}

@media (max-width: 768px) {
  .hero-inner {
    grid-template-columns: 1fr;
  }
  .hero-visual {
    display: none;
  }
}

.hero-tag {
  display: inline-block;
  background: var(--color-primary-light);
  color: var(--color-primary);
  font-size: 0.8rem;
  font-weight: 600;
  padding: 0.3rem 0.8rem;
  border-radius: 99px;
  margin-bottom: 1rem;
  letter-spacing: 0.02em;
}

.hero-title {
  font-size: clamp(2rem, 4vw, 2.75rem);
  line-height: 1.2;
  margin-bottom: 1rem;
}

.highlight {
  color: var(--color-primary);
  position: relative;
}

.hero-desc {
  font-size: 1.05rem;
  color: var(--color-text-muted);
  margin-bottom: 2rem;
  max-width: 520px;
  line-height: 1.75;
}

.hero-actions {
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
}

.btn-hero {
  padding: 0.8rem 2rem;
  font-size: 1rem;
  border-radius: var(--radius-md);
}

/* Visual card (mock preview) */
.hero-visual {
  display: flex;
  justify-content: center;
}

.visual-card {
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  padding: 1.5rem;
  box-shadow: var(--shadow-lg);
  width: 100%;
  max-width: 340px;
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}

.vc-rows {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.vc-row {
  display: grid;
  grid-template-columns: 12px 1fr auto;
  grid-template-rows: auto auto;
  column-gap: 0.5rem;
  row-gap: 0.3rem;
  align-items: center;
}

.vc-dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  grid-row: 1;
}

.vc-row.fake .vc-dot { background: var(--color-fake); }
.vc-row.real .vc-dot { background: var(--color-real); }

.vc-label {
  font-size: 0.8rem;
  font-weight: 600;
  color: var(--color-text-muted);
  grid-row: 1;
}

.vc-pct {
  font-size: 0.8rem;
  font-weight: 700;
  grid-row: 1;
}

.vc-row.fake .vc-pct { color: var(--color-fake); }
.vc-row.real .vc-pct { color: var(--color-real); }

.vc-bar {
  grid-column: 1 / -1;
  grid-row: 2;
  height: 8px;
  background: var(--color-border-light);
  border-radius: 99px;
  overflow: hidden;
}

.vc-fill {
  height: 100%;
  border-radius: 99px;
}

.vc-row.fake .vc-fill { background: var(--color-fake); }
.vc-row.real .vc-fill { background: var(--color-real); }

.vc-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-top: 1px solid var(--color-border);
  padding-top: 1rem;
}

.vc-badge {
  background: var(--color-fake);
  color: #fff;
  padding: 0.3rem 0.8rem;
  border-radius: 99px;
  font-size: 0.8rem;
  font-weight: 700;
}

.vc-conf {
  font-size: 0.78rem;
  color: var(--color-text-muted);
}

/* Features */
.section-title {
  font-size: 1.5rem;
  margin-bottom: 1.75rem;
  text-align: center;
}

.features-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 1.25rem;
}

.feature-card {
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
}

.feature-icon {
  font-size: 1.75rem;
}

.feature-title {
  font-size: 1rem;
}

.feature-desc {
  font-size: 0.875rem;
  color: var(--color-text-muted);
  line-height: 1.65;
}

/* CTA */
.cta-box {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1.5rem;
  padding: 2rem;
  flex-wrap: wrap;
}

.cta-title {
  font-size: 1.15rem;
  font-weight: 700;
  color: var(--color-text);
}
</style>
