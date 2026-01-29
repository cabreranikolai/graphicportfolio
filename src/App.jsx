import React from 'react';
import Layout from './components/Layout';
import Hero from './components/Hero';
import Gallery from './components/Gallery';
import './App.css';

function App() {
  return (
    <Layout>
      <Hero />
      <Gallery />

      <section id="about" style={{ padding: 'var(--spacing-xl) var(--spacing-md)', textAlign: 'center' }}>
        <div style={{ maxWidth: '600px', margin: '0 auto' }}>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '2.5rem', marginBottom: 'var(--spacing-md)' }}>About Me</h2>
          <p style={{ color: 'var(--color-text-muted)', lineHeight: '1.6', fontSize: '1.125rem' }}>
            I am a multidisciplinary visual designer with a passion for creating impactful brand identities and digital experiences.
            My work blends strategic thinking with aesthetic excellence to tell stories that matter.
          </p>
        </div>
      </section>

      <section id="contact" style={{ padding: 'var(--spacing-xl) var(--spacing-md)', textAlign: 'center', background: 'var(--color-bg-card)' }}>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '2.5rem', marginBottom: 'var(--spacing-md)' }}>Let's Work Together</h2>
        <p style={{ color: 'var(--color-text-muted)', marginBottom: 'var(--spacing-md)' }}>
          Currently available for freelance projects and collaboration.
        </p>
        <a href="mailto:hello@alexdesign.com" style={{
          display: 'inline-block',
          fontSize: '1.5rem',
          color: 'var(--color-primary)',
          fontWeight: '700',
          textDecoration: 'none'
        }}>
          hello@alexdesign.com
        </a>
      </section>
    </Layout>
  );
}

export default App;
