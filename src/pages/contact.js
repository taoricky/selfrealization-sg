export function renderContact() {
  return `
    <!-- Page Hero -->
    <section class="page-hero">
      <div class="container page-hero-content">
        <h1 class="page-hero-title">Contact Us</h1>
        <p class="page-hero-subtitle">We'd love to hear from you. Reach out to start your transformation journey or inquire about our programs and events.</p>
      </div>
    </section>

    <!-- Contact Section -->
    <section class="section">
      <div class="container">
        <div class="contact-grid">
          <!-- Contact Info Column -->
          <div class="contact-info-column">
            <h3 style="font-size: 1.6rem; color: var(--color-primary); margin-bottom: var(--space-md);">Get in Touch</h3>
            <p style="color: var(--color-text-muted); margin-bottom: var(--space-2xl); line-height: 1.8;">Whether you have questions about our training programs, upcoming events, or partnership opportunities, don't hesitate to reach out.</p>
            
            <div class="contact-info-card reveal reveal-delay-1">
              <div class="contact-info-icon">📧</div>
              <div>
                <h4 class="contact-info-title">Email Us</h4>
                <p class="contact-info-text"><a href="mailto:contact@selfrealization.sg" style="color: var(--color-accent);">contact@selfrealization.sg</a></p>
              </div>
            </div>

            <div class="contact-info-card reveal reveal-delay-2">
              <div class="contact-info-icon">🌐</div>
              <div>
                <h4 class="contact-info-title">Operating Regions</h4>
                <p class="contact-info-text">Singapore & Vietnam</p>
              </div>
            </div>

            <div class="contact-info-card reveal reveal-delay-3">
              <div class="contact-info-icon">🏢</div>
              <div>
                <h4 class="contact-info-title">Organization</h4>
                <p class="contact-info-text">Self Realization Fellowship Pte. Ltd.</p>
              </div>
            </div>

            <div class="contact-info-card reveal reveal-delay-4">
              <div class="contact-info-icon">⏰</div>
              <div>
                <h4 class="contact-info-title">Response Time</h4>
                <p class="contact-info-text">We typically respond within 24-48 hours during business days.</p>
              </div>
            </div>
          </div>

          <!-- Contact Form Column -->
          <div class="contact-form-card reveal">
            <h3 class="contact-form-title">Send a Message</h3>
            <p class="contact-form-subtitle">Fill out the form and we'll get back to you as soon as possible.</p>
            <form id="contact-form">
              <div class="form-group">
                <label class="form-label" for="c-name">Name <span class="required">*</span></label>
                <input class="form-input" type="text" id="c-name" name="name" required placeholder="Your full name" />
              </div>
              <div class="form-group">
                <label class="form-label" for="c-email">Email <span class="required">*</span></label>
                <input class="form-input" type="email" id="c-email" name="email" required placeholder="your@email.com" />
              </div>
              <div class="form-group">
                <label class="form-label" for="c-subject">Subject</label>
                <select class="form-input form-select" id="c-subject" name="subject">
                  <option value="">Select a topic</option>
                  <option value="Training Inquiry">Training Program Inquiry</option>
                  <option value="Event Inquiry">Event Inquiry</option>
                  <option value="Partnership">Partnership Opportunities</option>
                  <option value="General">General Question</option>
                </select>
              </div>
              <div class="form-group">
                <label class="form-label" for="c-message">Message <span class="required">*</span></label>
                <textarea class="form-textarea" id="c-message" name="message" required placeholder="Tell us how we can help..."></textarea>
              </div>
              <button type="submit" class="btn btn-primary btn-lg" style="width:100%; justify-content:center;">Send Message</button>
            </form>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="cta-section">
      <div class="container cta-content">
        <h2 class="cta-title reveal">Prefer to Explore First?</h2>
        <p class="cta-text reveal reveal-delay-1">Take a look at our training programs or browse upcoming events before reaching out.</p>
        <div class="cta-actions reveal reveal-delay-2">
          <a href="/training" class="btn btn-primary btn-lg" data-page="training">View Programs</a>
          <a href="/events" class="btn btn-white btn-lg" data-page="events">Browse Events</a>
        </div>
      </div>
    </section>
  `;
}
