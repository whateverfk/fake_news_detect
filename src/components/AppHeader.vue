<template>
  <header class="header">
    <div class="container header-inner">
      <!-- Logo -->
      <RouterLink to="/" class="logo">
        <span class="logo-icon">🛡️</span>
        <span class="logo-text">Fake<strong>Shield</strong></span>
      </RouterLink>

      <!-- Navigation -->
      <nav class="nav">
        <RouterLink to="/" class="nav-link" :class="{ active: $route.name === 'home' }">
          Trang Chủ
        </RouterLink>
        <RouterLink to="/analyze" class="nav-link nav-link--cta">
          Phân Tích Tin
        </RouterLink>
      </nav>
    </div>
  </header>
</template>

<script setup>
import { RouterLink } from 'vue-router'
</script>

<style scoped>
.header {
  position: sticky;
  top: 0;
  z-index: 100;
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border-bottom: 1px solid var(--color-border);
}

.header-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 64px;
}

/* Logo */
.logo {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 1.2rem;
  font-weight: 600;
  color: var(--color-text);
  transition: opacity var(--transition);
}

.logo:hover {
  opacity: 0.8;
}

.logo-icon {
  font-size: 1.4rem;
}

.logo-text strong {
  color: var(--color-primary);
}

/* Nav */
.nav {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.nav-link {
  padding: 0.4rem 0.875rem;
  border-radius: var(--radius-sm);
  font-size: 0.9rem;
  font-weight: 500;
  color: var(--color-text-muted);
  transition: all var(--transition);
}

.nav-link:hover,
.nav-link.active {
  color: var(--color-primary);
  background: var(--color-primary-light);
}

.nav-link--cta {
  background: var(--color-primary);
  color: #fff !important;
  font-weight: 600;
}

.nav-link--cta:hover {
  background: var(--color-primary-hover) !important;
  color: #fff !important;
}
</style>
