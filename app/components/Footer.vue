<template>
  <footer class="site-footer">
    <FestiveTreeline v-if="festive" />
    <div class="site-footer__inner">
      <div class="site-footer__brand">
        <NuxtLink to="/" class="site-footer__logo-link" aria-label="HerStory Africa home">
          <Logo size="2rem" :festive="festive" />
        </NuxtLink>
        <p class="site-footer__tagline">
          The women history forgot to teach you.
        </p>
      </div>

      <div class="site-footer__nav">
        <div class="site-footer__col">
          <h2 class="site-footer__col-title">Explore</h2>
          <NuxtLink to="/women" class="site-footer__link">All women</NuxtLink>
          <NuxtLink to="/timeline" class="site-footer__link">Timeline</NuxtLink>
          <NuxtLink to="/articles" class="site-footer__link">Articles</NuxtLink>
          <NuxtLink to="/opportunities" class="site-footer__link">Opportunities</NuxtLink>
          <NuxtLink to="/newsletter" class="site-footer__link">Newsletter</NuxtLink>
          <NuxtLink to="/newsletter/archive" class="site-footer__link">Past editions</NuxtLink>
          <NuxtLink to="/about" class="site-footer__link">About</NuxtLink>
          <NuxtLink to="/suggest" class="site-footer__link">Suggest a woman</NuxtLink>
        </div>

        <div class="site-footer__col">
          <h2 class="site-footer__col-title">Browse</h2>
          <NuxtLink to="/women/region/west-africa" class="site-footer__link">West Africa</NuxtLink>
          <NuxtLink to="/women/region/east-africa" class="site-footer__link">East Africa</NuxtLink>
          <NuxtLink to="/women/region/southern-africa" class="site-footer__link">Southern Africa</NuxtLink>
          <NuxtLink to="/women/region/central-africa" class="site-footer__link">Central Africa</NuxtLink>
          <NuxtLink to="/women/region/north-africa" class="site-footer__link">North Africa</NuxtLink>
          <NuxtLink to="/women/all" class="site-footer__link">All women A to Z</NuxtLink>
        </div>

        <div class="site-footer__col">
          <h2 class="site-footer__col-title">Contact</h2>
          <a
            href="mailto:hello.herstoryafrica@gmail.com"
            class="site-footer__link site-footer__link--contact"
          >
            <LucideMail :size="16" />
            hello.herstoryafrica@gmail.com
          </a>
          <a
            href="https://www.tiktok.com/@herstoryafrica"
            class="site-footer__link site-footer__link--contact"
            target="_blank"
            rel="noopener noreferrer"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              width="16"
              height="16"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M19.6 6.7a4.8 4.8 0 0 1-3.8-4.2V2h-3.4v13.4a2.9 2.9 0 1 1-2-2.8V9.2a6.3 6.3 0 1 0 5.4 6.2V9a8.1 8.1 0 0 0 4.7 1.5V7.1a4.8 4.8 0 0 1-.9-.4z" />
            </svg>
            TikTok @herstoryafrica
          </a>
          <a
            href="https://www.instagram.com/herstoryafrica_"
            class="site-footer__link site-footer__link--contact"
            target="_blank"
            rel="noopener noreferrer"
          >
            <LucideInstagram :size="16" />
            Instagram @herstoryafrica_
          </a>
          <a
            href="https://www.facebook.com/herstoryafriq"
            class="site-footer__link site-footer__link--contact"
            target="_blank"
            rel="noopener noreferrer"
          >
            <LucideFacebook :size="16" />
            Facebook @herstoryafriq
          </a>
        </div>
      </div>

      <div class="site-footer__newsletter">
        <h2 class="site-footer__col-title">Stay in the loop</h2>
        <p class="site-footer__newsletter-desc">
          New stories of remarkable African women, straight to your inbox.
        </p>
        <NewsletterForm placeholder="Your email address" />
        <NuxtLink to="/newsletter/archive" class="site-footer__link site-footer__archive">
          Explore past editions
          <LucideArrowRight :size="14" aria-hidden="true" />
        </NuxtLink>
      </div>

      <div class="site-footer__bottom">
        <p class="site-footer__line">
          &copy; {{ currentYear }} HerStory Africa. An educational project.
        </p>
        <p class="site-footer__line">
          Built with care for the women who came before us.
        </p>
        <p v-if="festive" class="site-footer__line site-footer__festive">
          Happy holidays from HerStory Africa.
          <button
            type="button"
            class="site-footer__snow"
            @click="setValue('festiveSnow', !festiveSnow)"
          >
            <LucideSnowflake :size="16" aria-hidden="true" />
            Falling snow: {{ festiveSnow ? "on" : "off" }}
          </button>
        </p>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
const currentYear = new Date().getFullYear()

const { festive } = useFestive()
const { festiveSnow, setValue } = useApp()
</script>

<style scoped>
.site-footer {
  position: relative;
  border-top: 1px solid var(--border-light);
  background: var(--surface-muted);
  margin-top: 32px;
}

.site-footer__inner {
  max-width: 64rem;
  margin: 0 auto;
  padding: 40px 24px calc(28px + var(--bottom));
  display: flex;
  flex-direction: column;
  gap: 28px;
}

@media (min-width: 768px) {
  .site-footer__inner {
    padding: 48px 32px 32px;
  }
}

.site-footer__brand {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.site-footer__logo-link {
  display: inline-flex;
  align-items: center;
  align-self: flex-start;
  min-height: 44px;
  text-decoration: none;
}

.site-footer__tagline {
  font-size: 15px;
  font-style: italic;
  color: var(--text-muted);
  margin: 0;
}

.site-footer__nav {
  display: flex;
  flex-wrap: wrap;
  gap: 24px 40px;
}

.site-footer__col {
  display: flex;
  flex-direction: column;
  min-width: 128px;
}

.site-footer__col-title {
  font-size: 12px;
  font-weight: 700;
  color: var(--text-muted);
  text-transform: uppercase;
  letter-spacing: 0.06em;
  margin: 0 0 6px;
}

.site-footer__link {
  display: flex;
  align-items: center;
  min-height: 40px;
  font-size: 15px;
  color: var(--text-secondary);
  text-decoration: none;
  transition: color 0.15s ease;
}

.site-footer__link:hover {
  color: var(--color-primary);
}

.site-footer__link--contact {
  gap: 6px;
  word-break: break-all;
}

.site-footer__newsletter {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding-top: 24px;
  border-top: 1px solid var(--border-light);
}

.site-footer__newsletter .site-footer__col-title {
  margin-bottom: 0;
}

.site-footer__archive {
  display: inline-flex;
  align-self: flex-start;
  gap: 6px;
  color: var(--color-primary);
  font-weight: 600;
}

.site-footer__newsletter-desc {
  font-size: 15px;
  line-height: 1.5;
  color: var(--text-secondary);
  margin: 0;
  max-width: 24rem;
}

.site-footer__bottom {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding-top: 20px;
  border-top: 1px solid var(--border-light);
}

@media (min-width: 768px) {
  .site-footer__bottom {
    flex-direction: row;
    flex-wrap: wrap;
    justify-content: space-between;
    gap: 8px;
  }
}

.site-footer__line {
  font-size: 13px;
  color: var(--text-muted);
  margin: 0;
}

.site-footer__festive {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0 16px;
  width: 100%;
}

.site-footer__snow {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-height: 44px;
  padding: 0;
  font: inherit;
  font-weight: 600;
  color: var(--color-primary);
  background: none;
  border: 0;
  cursor: pointer;
}

/* The snow never falls for these readers, so there is nothing to switch. */
@media (prefers-reduced-motion: reduce) {
  .site-footer__snow {
    display: none;
  }
}
</style>
