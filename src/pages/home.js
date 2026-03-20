export function renderHome() {
  return `
    <!-- Hero Section -->
    <section class="hero" id="home-hero">
      <div class="container hero-content">
        <span class="hero-label">Self Realization Fellowship</span>
        <h1 class="hero-title">Empowering Minds,<br/><em>Nurturing Souls</em></h1>
        <p class="hero-desc">Guiding individuals on a transformative journey of self-discovery and professional growth through spiritual training, NLP coaching, and experiential learning.</p>
        <div class="hero-actions">
          <a href="/training" class="btn btn-primary btn-lg" data-page="training">Explore Training →</a>
          <a href="/events" class="btn btn-white btn-lg" data-page="events">Upcoming Events</a>
        </div>
      </div>
      <div class="hero-decor" aria-hidden="true">
        <svg viewBox="0 0 500 500" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="250" cy="250" r="200" stroke="white" stroke-width="0.5"/>
          <circle cx="250" cy="250" r="150" stroke="white" stroke-width="0.5"/>
          <circle cx="250" cy="250" r="100" stroke="white" stroke-width="0.5"/>
          <circle cx="250" cy="250" r="50" stroke="white" stroke-width="0.5"/>
          <line x1="250" y1="50" x2="250" y2="450" stroke="white" stroke-width="0.5"/>
          <line x1="50" y1="250" x2="450" y2="250" stroke="white" stroke-width="0.5"/>
          <line x1="109" y1="109" x2="391" y2="391" stroke="white" stroke-width="0.5"/>
          <line x1="391" y1="109" x2="109" y2="391" stroke="white" stroke-width="0.5"/>
        </svg>
      </div>
    </section>

    <!-- Stats Bar -->
    <section class="section" style="padding-top: 0;">
      <div class="container">
        <div class="stats-bar reveal">
          <div class="stat-item">
            <div class="stat-number">24+</div>
            <div class="stat-label">Years of Methodology</div>
          </div>
          <div class="stat-item">
            <div class="stat-number">70%</div>
            <div class="stat-label">Practical Application</div>
          </div>
          <div class="stat-item">
            <div class="stat-number">5</div>
            <div class="stat-label">Training Programs</div>
          </div>
          <div class="stat-item">
            <div class="stat-number">2</div>
            <div class="stat-label">Countries Active</div>
          </div>
        </div>
      </div>
    </section>

    <!-- Transformation Journey -->
    <section class="section section--alt" id="transformation">
      <div class="container">
        <div class="section-header">
          <span class="section-label">Our Approach</span>
          <h2 class="section-title">Transformation Journey</h2>
          <p class="section-subtitle">Discover how our proven approach creates lasting change through experiential learning, personalized support, and measurable results.</p>
        </div>
        <div class="grid-4">
          <div class="feature-card reveal reveal-delay-1">
            <div class="feature-icon">🎯</div>
            <h3 class="feature-title">Hands-On Mastery</h3>
            <p class="feature-text">70% practical application and supervised practice. Build skills that stick and capabilities that last beyond the classroom.</p>
          </div>
          <div class="feature-card reveal reveal-delay-2">
            <div class="feature-icon">🧠</div>
            <h3 class="feature-title">Science-Backed Transformation</h3>
            <p class="feature-text">24 years of proven methodology integrating Multiple Intelligences, Brain Science, and Somatic Intelligence for sustainable growth.</p>
          </div>
          <div class="feature-card reveal reveal-delay-3">
            <div class="feature-icon">🤝</div>
            <h3 class="feature-title">Your Growth, Our Commitment</h3>
            <p class="feature-text">Dedicated coaches, personalized support, and a trusted community where you're safe to experiment, learn, and thrive.</p>
          </div>
          <div class="feature-card reveal reveal-delay-4">
            <div class="feature-icon">📊</div>
            <h3 class="feature-title">Measurable Progress</h3>
            <p class="feature-text">Track your soft skills development with our unique framework. Integrate learning into work, relationships, and daily life for lasting impact.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Training Programs Preview -->
    <section class="section" id="training-preview">
      <div class="container">
        <div class="section-header">
          <span class="section-label">Programs</span>
          <h2 class="section-title">Training Programs</h2>
          <p class="section-subtitle">Experience real growth through proven methods. Develop self-mastery for today's challenges and tomorrow's opportunities.</p>
        </div>
        <div class="grid-3">
          <div class="training-card reveal reveal-delay-1">
            <div class="training-card-img-wrap">
              <div class="training-card-img" style="background: linear-gradient(135deg, #1a3a5c 0%, #2a5a8c 100%); display:flex; align-items:center; justify-content:center; color: rgba(255,255,255,0.2); font-size: 3rem;">💬</div>
            </div>
            <div class="training-card-body">
              <h3 class="training-card-title">Effective NLP Communication</h3>
              <a href="https://selfrealization.sg/effective-nlp-communication/" class="training-card-link">Learn More →</a>
            </div>
          </div>
          <div class="training-card reveal reveal-delay-2">
            <div class="training-card-img-wrap">
              <div class="training-card-img" style="background: linear-gradient(135deg, #2a5a8c 0%, #3a7ab0 100%); display:flex; align-items:center; justify-content:center; color: rgba(255,255,255,0.2); font-size: 3rem;">🧘</div>
            </div>
            <div class="training-card-body">
              <h3 class="training-card-title">Building Mental & Emotional Resilience for Professional Excellence</h3>
              <a href="https://selfrealization.sg/building-mental-emotional-resilience-for-professional-excellence/" class="training-card-link">Learn More →</a>
            </div>
          </div>
          <div class="training-card reveal reveal-delay-3">
            <div class="training-card-img-wrap">
              <div class="training-card-img" style="background: linear-gradient(135deg, #0e2240 0%, #1a3a5c 100%); display:flex; align-items:center; justify-content:center; color: rgba(255,255,255,0.2); font-size: 3rem;">🏆</div>
            </div>
            <div class="training-card-body">
              <h3 class="training-card-title">Coaching to Build Ownership and Drive Performance</h3>
              <a href="https://selfrealization.sg/coaching-to-build-ownership-and-drive-performance/" class="training-card-link">Learn More →</a>
            </div>
          </div>
        </div>
        <div style="text-align:center; margin-top: var(--space-2xl);">
          <a href="/training" class="btn btn-secondary" data-page="training">View All Programs →</a>
        </div>
      </div>
    </section>

    <!-- Events Preview -->
    <section class="section section--alt" id="events-preview">
      <div class="container">
        <div class="section-header">
          <span class="section-label">What's Happening</span>
          <h2 class="section-title">Discover Events & Courses</h2>
          <p class="section-subtitle">Stay connected with the latest programs, events, and community activities.</p>
        </div>
        <div class="grid-2">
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
              <h3 class="event-card-title">Deep International Integration: Accessing New Capital Through SGX 2025</h3>
              <div class="event-card-meta">
                <span class="event-card-tag">Events</span>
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
              </div>
              <span class="event-card-link">Learn More →</span>
            </div>
          </a>
        </div>
        <div style="text-align:center; margin-top: var(--space-2xl);">
          <a href="/events" class="btn btn-secondary" data-page="events">More Events →</a>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="cta-section">
      <div class="container cta-content">
        <h2 class="cta-title reveal">Begin Your Transformation</h2>
        <p class="cta-text reveal reveal-delay-1">Start with our foundational programs designed to introduce you to transformative practices and essential skills for personal and professional growth.</p>
        <div class="cta-actions reveal reveal-delay-2">
          <a href="/training" class="btn btn-primary btn-lg" data-page="training">Discover Programs</a>
          <a href="/contact" class="btn btn-white btn-lg" data-page="contact">Book a Session</a>
        </div>
      </div>
    </section>
  `;
}
