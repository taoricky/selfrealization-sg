export function renderAbout() {
  return `
    <!-- Page Hero -->
    <section class="page-hero">
      <div class="container page-hero-content">
        <h1 class="page-hero-title">About Us</h1>
        <p class="page-hero-subtitle">Empowering minds and nurturing souls through transformative self-discovery and professional growth.</p>
      </div>
    </section>

    <!-- Mission Section -->
    <section class="section">
      <div class="container">
        <div class="about-content-section reveal">
          <div class="about-text-block">
            <span class="section-label" style="text-align:left;">Our Mission</span>
            <h3>Guiding Transformative Journeys</h3>
            <p>Self Realization Fellowship (SRF) is dedicated to guiding individuals on a transformative journey of self-discovery and inner peace through spiritual training, meditation, and mindfulness.</p>
            <p>We believe in empowering people to unlock their true potential, fostering both personal and professional growth through evidence-based methodologies and compassionate coaching.</p>
          </div>
          <div class="about-image-block">
            <div style="width:100%; height:400px; background: linear-gradient(135deg, #1a3a5c 0%, #2a5a8c 50%, #c9944a 100%); border-radius: var(--radius-xl); display:flex; align-items:center; justify-content:center;">
              <span style="font-size: 5rem; opacity: 0.2;">✦</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Who We Are -->
    <section class="section section--alt">
      <div class="container">
        <div class="about-content-section reverse reveal">
          <div class="about-text-block">
            <span class="section-label" style="text-align:left;">Who We Are</span>
            <h3>Our Story & Evolution</h3>
            <p>Launched during the pandemic, Self Realization Fellowship initially focused on spiritual retreats designed to provide mental clarity and holistic well-being benefits.</p>
            <p>Over time, we expanded into a comprehensive "Mind Transformation Journey," integrating spiritual coaching, reflexive practice, and Neuro-Linguistic Programming (NLP) into our offerings.</p>
            <p>Today, SRF has developed a full-service Event Management arm, specializing in corporate and SME engagement across Vietnam and Singapore, bridging cultures and creating opportunities for meaningful professional development.</p>
          </div>
          <div class="about-image-block">
            <div style="width:100%; height:400px; background: linear-gradient(135deg, #0e2240 0%, #1a3a5c 50%, #2a5a8c 100%); border-radius: var(--radius-xl); display:flex; align-items:center; justify-content:center;">
              <span style="font-size: 5rem; opacity: 0.2;">🌏</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Team & Expertise -->
    <section class="section">
      <div class="container">
        <div class="section-header">
          <span class="section-label">Our People</span>
          <h2 class="section-title">Team & Expertise</h2>
          <p class="section-subtitle">Led by experienced practitioners with decades of combined expertise in NLP, coaching, and transformative education.</p>
        </div>
        <div class="grid-2" style="max-width: 800px; margin: 0 auto;">
          <div class="team-card reveal reveal-delay-1">
            <div class="team-avatar">DV</div>
            <h4 class="team-name">Dr. David Nguyen Quang Vu</h4>
            <p class="team-role">Lead Instructor & Founder</p>
            <p class="team-bio">Certified NLP practitioner specializing in Building Mental & Emotional Resilience, Effective Workplace Communication, and Coaching to Build Ownership and Drive Performance.</p>
          </div>
          <div class="team-card reveal reveal-delay-2">
            <div class="team-avatar">JC</div>
            <h4 class="team-name">Joseph Ch'ng</h4>
            <p class="team-role">NLP & ICI Coach Trainer</p>
            <p class="team-bio">Affiliated trainer bringing deep expertise in Neuro-Linguistic Programming and International Coach Integration methodologies to our programs.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Certifications -->
    <section class="section section--alt">
      <div class="container">
        <div class="section-header">
          <span class="section-label">Credentials</span>
          <h2 class="section-title">Certifications & Accreditations</h2>
          <p class="section-subtitle">Our programs are delivered by certified professionals with recognized qualifications in NLP and coaching.</p>
        </div>
        <div class="grid-3">
          <div class="feature-card reveal reveal-delay-1" style="text-align:center;">
            <div class="feature-icon" style="margin: 0 auto var(--space-lg);">🎓</div>
            <h3 class="feature-title">Mental & Emotional Resilience</h3>
            <p class="feature-text">Certified program in Building Mental & Emotional Resilience for Professional Excellence.</p>
          </div>
          <div class="feature-card reveal reveal-delay-2" style="text-align:center;">
            <div class="feature-icon" style="margin: 0 auto var(--space-lg);">💬</div>
            <h3 class="feature-title">Effective Communication</h3>
            <p class="feature-text">Certified in Bridging Gaps with Effective Workplace Communication methodologies.</p>
          </div>
          <div class="feature-card reveal reveal-delay-3" style="text-align:center;">
            <div class="feature-icon" style="margin: 0 auto var(--space-lg);">🏅</div>
            <h3 class="feature-title">Ownership & Performance</h3>
            <p class="feature-text">Certified coaching program for Building Ownership and Driving Performance in teams.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="cta-section">
      <div class="container cta-content">
        <h2 class="cta-title reveal">Ready to Start Your Journey?</h2>
        <p class="cta-text reveal reveal-delay-1">Whether you're beginning your personal development path or looking for customized organizational training, we're here to guide you.</p>
        <div class="cta-actions reveal reveal-delay-2">
          <a href="/training" class="btn btn-primary btn-lg" data-page="training">Explore Our Programs</a>
          <a href="/contact" class="btn btn-white btn-lg" data-page="contact">Get in Touch</a>
        </div>
      </div>
    </section>
  `;
}
