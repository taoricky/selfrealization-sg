export function renderEvents() {
  return `
    <!-- Page Hero -->
    <section class="page-hero">
      <div class="container page-hero-content">
        <h1 class="page-hero-title">Events</h1>
        <p class="page-hero-subtitle">Discover new activities, connect with our community, and stay updated on the latest programs and gatherings.</p>
      </div>
    </section>

    <!-- Events List -->
    <section class="section">
      <div class="container container--narrow">
        <div class="section-header">
          <span class="section-label">Latest Events</span>
          <h2 class="section-title">Upcoming & Recent Events</h2>
          <p class="section-subtitle">Stay connected with the latest insights, programs, and events from Self Realization Fellowship.</p>
        </div>

        <div style="display: flex; flex-direction: column; gap: var(--space-lg);">
          <a href="https://selfrealization.sg/vietnam-pavilion-singapore-fintech-festival-2025/" class="event-card reveal reveal-delay-1">
            <div class="event-card-date">
              <span class="event-card-day">18</span>
              <span class="event-card-month">Nov</span>
              <span class="event-card-year">2025</span>
            </div>
            <div class="event-card-body">
              <h3 class="event-card-title">Vietnam Pavilion Singapore Fintech Festival 2025</h3>
              <div class="event-card-meta">
                <span class="event-card-tag">Events</span>
                <span>2:23 PM</span>
              </div>
              <span class="event-card-link">Learn More →</span>
            </div>
          </a>

          <a href="https://selfrealization.sg/deep-international-integration-accessing-new-and-diverse-capital-through-the-singapore-exchange-2025-2/" class="event-card reveal reveal-delay-2">
            <div class="event-card-date">
              <span class="event-card-day">28</span>
              <span class="event-card-month">Sep</span>
              <span class="event-card-year">2025</span>
            </div>
            <div class="event-card-body">
              <h3 class="event-card-title">Deep International Integration: Accessing New And Diverse Capital Through The Singapore Exchange 2025</h3>
              <div class="event-card-meta">
                <span class="event-card-tag">Events</span>
                <span>8:08 AM</span>
              </div>
              <span class="event-card-link">Learn More →</span>
            </div>
          </a>

          <a href="https://selfrealization.sg/vietnam-singapore-fintech-bridge/" class="event-card reveal reveal-delay-3">
            <div class="event-card-date">
              <span class="event-card-day">30</span>
              <span class="event-card-month">Aug</span>
              <span class="event-card-year">2025</span>
            </div>
            <div class="event-card-body">
              <h3 class="event-card-title">Vietnam-Singapore Fintech Bridge</h3>
              <div class="event-card-meta">
                <span class="event-card-tag">Events</span>
                <span>1:46 PM</span>
              </div>
              <span class="event-card-link">Learn More →</span>
            </div>
          </a>

          <a href="https://selfrealization.sg/caravan-dong-thap-lighting-the-way-to-school-2025/" class="event-card reveal reveal-delay-4">
            <div class="event-card-date">
              <span class="event-card-day">01</span>
              <span class="event-card-month">Aug</span>
              <span class="event-card-year">2025</span>
            </div>
            <div class="event-card-body">
              <h3 class="event-card-title">Caravan Dong Thap: Lighting the Way to School 2025</h3>
              <div class="event-card-meta">
                <span class="event-card-tag">Events</span>
                <span>9:00 AM</span>
              </div>
              <span class="event-card-link">Learn More →</span>
            </div>
          </a>

          <a href="https://selfrealization.sg/caravan-quang-ninh-2026-journey-of-connection/" class="event-card reveal reveal-delay-1">
            <div class="event-card-date">
              <span class="event-card-day">21</span>
              <span class="event-card-month">Apr</span>
              <span class="event-card-year">2025</span>
            </div>
            <div class="event-card-body">
              <h3 class="event-card-title">Caravan Quang Ninh 2025: Journey of Connection</h3>
              <div class="event-card-meta">
                <span class="event-card-tag">Events</span>
                <span>4:42 AM</span>
              </div>
              <span class="event-card-link">Learn More →</span>
            </div>
          </a>
        </div>

        <div style="text-align:center; margin-top: var(--space-3xl);">
          <a href="https://selfrealization.sg/news/" class="btn btn-secondary btn-lg">View All News →</a>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="cta-section">
      <div class="container cta-content">
        <h2 class="cta-title reveal">Want to Host an Event?</h2>
        <p class="cta-text reveal reveal-delay-1">We specialize in corporate and SME event management across Vietnam and Singapore. Let's create something meaningful together.</p>
        <div class="cta-actions reveal reveal-delay-2">
          <a href="/contact" class="btn btn-primary btn-lg" data-page="contact">Contact Us</a>
          <a href="/about" class="btn btn-white btn-lg" data-page="about">Learn About Us</a>
        </div>
      </div>
    </section>
  `;
}
