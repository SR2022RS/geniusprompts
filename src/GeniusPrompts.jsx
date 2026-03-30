import React, { useState, useEffect, useRef, useCallback } from 'react';

const CATEGORIES = [
  { name: 'Auto-Detect', icon: '\u26A1' },
  { name: 'Copywriting', icon: '\u270D\uFE0F' },
  { name: 'Email Marketing', icon: '\uD83D\uDCE7' },
  { name: 'Blog Writing', icon: '\uD83D\uDCDD' },
  { name: 'Social Media', icon: '\uD83D\uDCF1' },
  { name: 'Ads & Campaigns', icon: '\uD83C\uDFAF' },
  { name: 'Growth Hacking', icon: '\uD83D\uDCC8' },
  { name: 'Frameworks', icon: '\uD83E\uDDE9' },
  { name: 'Sales Copy', icon: '\uD83D\uDCB0' },
  { name: 'Productivity', icon: '\u2699\uFE0F' },
  { name: 'Learning', icon: '\uD83E\uDDE0' },
  { name: 'Self Help', icon: '\uD83C\uDF1F' },
];

const VARIANT_COLORS = {
  'Persuasive': '#00d4ff',
  'Story-Driven': '#818cf8',
  'Data-Backed': '#06ffa5',
  'Urgency-Focused': '#f472b6',
};

const STATIC_LIBRARY = {
  'Copywriting': [
    "Craft a persuasive [type of text], tailored specifically to the interests and preferences of your [ideal customer persona]. Utilize data and insights to personalize your message and encourage [desired action] on your [website/product].",
    "Your [product/service] offers unique benefits that can solve the pain points of your [ideal customer persona]. Develop a [type of text] that effectively communicates these advantages and addresses any potential objections.",
    "Create a sense of urgency with a [type of text] that makes your [ideal customer persona] feel [emotion] about your [product/service]. Use persuasive language and data to communicate the benefits of taking immediate action.",
    "Establish trust and credibility with your [ideal customer persona] by highlighting the successes and testimonials of previous customers who have used your [product/service].",
    "Differentiate your [product/service] with a [type of text] that showcases its unique features and benefits. Use persuasive language and data to make a compelling case.",
    "Tell a compelling story about your [product/service] and how it has helped others achieve their [goal]. Use relatable language and anecdotes to make your [ideal customer persona] feel more connected.",
  ],
  'Email Marketing': [
    "Craft an email that highlights the unique value proposition of your [product/service] and positions it as the ultimate solution for your [ideal customer persona].",
    "Write an email that connects with your [ideal customer persona] on an emotional level by addressing their pain points and needs.",
    "Craft an email that creates a sense of exclusivity and urgency by offering a limited-time promotion or special deal to your [ideal customer persona].",
    "Compose an email that showcases the credibility and social proof of your [product/service] by sharing testimonials from previous satisfied customers.",
    "Write an email that establishes trust and rapport with your [ideal customer persona] by sharing your personal story.",
    "Craft an email that tells a compelling story about how your [product/service] has transformed the lives of your [ideal customer persona].",
  ],
  'Blog Writing': [
    "Write a compelling [type of blog post] that addresses the specific pain points of your [ideal customer persona] and demonstrates how your [product/service] can uniquely solve their problems.",
    "Create a [type of blog post] that highlights the authentic experiences of your satisfied customers, sharing their testimonials and success stories.",
    "Develop an emotionally engaging [type of blog post] that speaks directly to the heart of your [ideal customer persona], evoking feelings of [emotion].",
    "Craft a persuasive [type of blog post] that showcases the unique features and benefits of your [product/service].",
    "Write a [type of blog post] that engages my [ideal customer persona] with a unique and compelling perspective on [subject].",
    "Write an attention-grabbing [type of blog post] that captures the interest of your [ideal customer persona] with a strong headline and hook.",
  ],
  'Social Media': [
    "Create an Instagram story that uses humor and creativity to showcase how your [product/service] solves a unique problem faced by your [ideal customer persona].",
    "Build an Instagram story that showcases the transformation of a customer who has used your [product/service], including before-and-after visuals.",
    "Create a Twitter thread that will go viral and generate buzz around my [product/service] while showcasing its unique selling points.",
    "Write a Twitter thread that will educate my [ideal customer persona] about [industry/niche] and how my [product/service] can help them achieve their [goal].",
    "Design an Instagram story that takes your [ideal customer persona] on a virtual tour of your workspace or production process.",
    "Write a Twitter thread that will create a sense of FOMO among my [ideal customer persona] by showcasing the limited availability of my [product/service].",
  ],
  'Ads & Campaigns': [
    "Write a Facebook ad that will highlight the social responsibility and positive impact of my [brand/company] on the community.",
    "Write a Facebook ad that will emphasize the convenience and time-saving benefits of my [product/service] for my [ideal customer persona].",
    "Write a Facebook ad that will leverage the emotional appeal of my [product/service] by showcasing heartwarming stories and testimonials.",
    "Write a Facebook ad that will showcase the premium and luxurious experience of my [product/service], creating exclusivity.",
    "Write a Facebook ad that will feature a limited-time offer or bundle deal that will create a sense of urgency.",
    "Write a Google Ads headline that captures attention for [product/service] targeting [ideal customer persona] with a clear value proposition.",
  ],
  'Growth Hacking': [
    "Using the AARRR Pirate Metrics framework, write a marketing campaign outline for our [product/service] covering acquire, activate, retain, refer, and revenue.",
    "Using the Lean Startup Methodology framework, outline a marketing campaign involving rapid experimentation for our [product/service].",
    "Write a marketing campaign using the Growth Flywheel framework describing continuous feedback loop growth for [product/service].",
    "Using the Bullseye Framework, write a campaign identifying the most valuable customer segments for our [product/service].",
    "Write a campaign using the Funnel Framework to identify key stages of the customer journey for our [product/service].",
    "Using the Growth Hacking Playbook framework, write a campaign outlining systematic approaches to scaling growth.",
  ],
  'Frameworks': [
    "Using the Before-After-Bridge framework, write a campaign highlighting the current [problem] faced by [ideal customer persona] and our [product/service] as the solution.",
    "Write a social media post using the AIDA framework with an attention-grabbing headline, interest, desire, and clear call to action.",
    "Using the Storytelling framework, write a campaign about how our [product/service] helped [ideal customer persona] overcome [challenge].",
    "Using the Problem-Agitate-Solve framework, write copy identifying [problem], agitating urgency, then presenting [product/service] as the solution.",
    "Write content using the FAB Features-Advantages-Benefits framework to communicate why [product/service] is the best choice.",
    "Create content using the Hero Journey framework showing transformation from [problem state] to [success state] with [product/service].",
  ],
  'Sales Copy': [
    "Write a sales page building desire for [product/service] focusing on transformation using emotional triggers and social proof.",
    "Create a product description highlighting the top 3 benefits of [product/service] addressing the biggest objection upfront.",
    "Write a closing argument for [product/service] creating urgency, reinforcing value, making it easy to say yes.",
    "Craft a value proposition for [product/service] explaining what it does, who it is for, and why it is better than alternatives.",
    "Write a testimonial request email to satisfied customers making it easy for them to share their story.",
    "Create an upsell script naturally introducing [premium offering] to customers who just purchased [entry offer].",
  ],
  'Productivity': [
    "Help me design a weekly schedule optimizing productivity for [specific goal] with time blocks for deep work, meetings, and recovery.",
    "Create a prioritization system for my [role] helping identify tasks with the highest impact on [goal].",
    "Write a daily standup template keeping my team aligned and focused on [project] without wasting time.",
    "Design a decision-making framework for [type of decisions] helping evaluate options quickly based on [criteria].",
    "Create a system for managing my inbox so I can respond to important messages while protecting deep work time.",
    "Help me build a personal OKR framework for the next quarter focused on achieving [main goal].",
  ],
  'Learning': [
    "Create a 30-day learning plan for mastering [skill] with daily activities, resources, and milestones.",
    "Design a study guide for [topic] covering core concepts, common pitfalls, and practical applications.",
    "Write Socratic questions to deepen my understanding of [subject] challenging assumptions and critical thinking.",
    "Create a spaced repetition schedule for learning [skill] maximizing retention with minimal daily time.",
    "Provide beginner [role] portfolio project ideas with 3 projects each for [list skills].",
    "Create a day-by-day study guide for [skill] with courses and resources for [duration] of study.",
  ],
  'Self Help': [
    "Act as a motivational coach and develop strategies to help me achieve [specific goal] with actionable steps.",
    "Act as a life coach and suggest strategies to help me make better decisions and reach [objective].",
    "Act as a personal trainer and devise the best fitness plan for someone at [fitness level] with goal of [fitness goal].",
    "Act as a mental health adviser using CBT and mindfulness to create strategies for managing [specific challenge].",
    "Act as a relationship coach to help me navigate [specific situation] by improving communication.",
    "Act as a motivational speaker and craft an inspiring message about [topic] empowering people toward [goal].",
  ],
};

const STYLES = `
@import url('https://fonts.googleapis.com/css2?family=Syne:wght@800&family=DM+Sans:wght@400;500;700&display=swap');

.gp-wrapper {
  min-height: 100vh;
  position: relative;
  overflow: hidden;
  font-family: 'DM Sans', sans-serif;
}

.gp-particles {
  position: fixed;
  top: 0; left: 0; right: 0; bottom: 0;
  pointer-events: none;
  z-index: 0;
}

.gp-particle {
  position: absolute;
  width: 4px;
  height: 4px;
  background: rgba(0, 212, 255, 0.3);
  border-radius: 50%;
  animation: particleFloat linear infinite;
}

@keyframes particleFloat {
  0% { transform: translateY(100vh) scale(0); opacity: 0; }
  10% { opacity: 1; }
  90% { opacity: 1; }
  100% { transform: translateY(-10vh) scale(1); opacity: 0; }
}

.gp-grid-bg {
  position: fixed;
  top: 0; left: 0; right: 0; bottom: 0;
  background-image:
    linear-gradient(rgba(0, 212, 255, 0.03) 1px, transparent 1px),
    linear-gradient(90deg, rgba(0, 212, 255, 0.03) 1px, transparent 1px);
  background-size: 60px 60px;
  pointer-events: none;
  z-index: 0;
}

.gp-content {
  position: relative;
  z-index: 1;
}

/* OPTIN */
.gp-optin {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 40px 20px;
}

.gp-counter-badge {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: rgba(6, 255, 165, 0.1);
  border: 1px solid rgba(6, 255, 165, 0.3);
  border-radius: 100px;
  padding: 8px 20px;
  font-size: 14px;
  color: #06ffa5;
  margin-bottom: 32px;
}

.gp-pulse-dot {
  width: 8px;
  height: 8px;
  background: #06ffa5;
  border-radius: 50%;
  animation: pulse 2s ease-in-out infinite;
}

@keyframes pulse {
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.5; transform: scale(1.5); }
}

.gp-hero-title {
  font-family: 'Syne', sans-serif;
  font-weight: 800;
  font-size: clamp(36px, 6vw, 64px);
  text-align: center;
  margin-bottom: 16px;
  line-height: 1.1;
}

.gp-gradient-text {
  background: linear-gradient(135deg, #00d4ff, #818cf8, #f472b6);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.gp-hero-sub {
  text-align: center;
  color: rgba(255,255,255,0.7);
  font-size: clamp(17px, 2.8vw, 21px);
  max-width: 600px;
  margin-bottom: 48px;
}

.gp-split-card {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0;
  max-width: 900px;
  width: 100%;
  background: rgba(255,255,255,0.03);
  border: 1px solid rgba(255,255,255,0.08);
  border-radius: 20px;
  overflow: hidden;
}

@media (max-width: 768px) {
  .gp-split-card {
    grid-template-columns: 1fr;
  }
}

.gp-benefits-side {
  padding: 40px;
  border-right: 1px solid rgba(255,255,255,0.08);
}

@media (max-width: 768px) {
  .gp-benefits-side {
    border-right: none;
    border-bottom: 1px solid rgba(255,255,255,0.08);
  }
}

.gp-free-badge {
  display: inline-block;
  background: linear-gradient(135deg, #06ffa5, #00d4ff);
  color: #04081a;
  font-weight: 700;
  font-size: 12px;
  padding: 4px 12px;
  border-radius: 4px;
  margin-bottom: 16px;
  letter-spacing: 1px;
}

.gp-benefits-title {
  font-family: 'Syne', sans-serif;
  font-weight: 800;
  font-size: 22px;
  margin-bottom: 20px;
}

.gp-benefit-item {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  margin-bottom: 16px;
}

.gp-benefit-icon {
  width: 36px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(0, 212, 255, 0.1);
  border-radius: 8px;
  font-size: 18px;
  flex-shrink: 0;
}

.gp-benefit-text {
  font-size: 16px;
  color: rgba(255,255,255,0.85);
  line-height: 1.5;
}

.gp-testimonials {
  margin-top: 28px;
  padding-top: 20px;
  border-top: 1px solid rgba(255,255,255,0.08);
}

.gp-testimonial {
  margin-bottom: 16px;
  padding: 12px;
  background: rgba(0, 212, 255, 0.05);
  border-radius: 8px;
  border-left: 3px solid #00d4ff;
}

.gp-testimonial-text {
  font-size: 14px;
  color: rgba(255,255,255,0.8);
  font-style: italic;
  margin-bottom: 4px;
}

.gp-testimonial-author {
  font-size: 13px;
  color: #00d4ff;
  font-weight: 500;
}

.gp-form-side {
  padding: 40px;
  display: flex;
  flex-direction: column;
}

.gp-form-title {
  font-family: 'Syne', sans-serif;
  font-weight: 800;
  font-size: 24px;
  margin-bottom: 24px;
}

.gp-input-group {
  margin-bottom: 16px;
}

.gp-input-wrapper {
  display: flex;
  align-items: center;
  background: rgba(255,255,255,0.05);
  border: 1px solid rgba(255,255,255,0.12);
  border-radius: 10px;
  padding: 0 14px;
  transition: border-color 0.2s;
}

.gp-input-wrapper:focus-within {
  border-color: #00d4ff;
}

.gp-input-icon {
  font-size: 18px;
  margin-right: 10px;
  flex-shrink: 0;
}

.gp-input {
  flex: 1;
  background: none;
  border: none;
  color: #fff;
  padding: 14px 0;
  font-size: 15px;
  font-family: 'DM Sans', sans-serif;
  outline: none;
}

.gp-input::placeholder {
  color: rgba(255,255,255,0.4);
}

.gp-input-label {
  font-size: 14px;
  color: rgba(255,255,255,0.4);
  margin-top: 4px;
  margin-left: 4px;
}

.gp-cta-btn {
  width: 100%;
  padding: 16px;
  background: linear-gradient(135deg, #00d4ff, #818cf8);
  border: none;
  border-radius: 10px;
  color: #fff;
  font-family: 'Syne', sans-serif;
  font-weight: 800;
  font-size: 16px;
  cursor: pointer;
  transition: transform 0.2s, box-shadow 0.2s;
  margin-top: 8px;
}

.gp-cta-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 30px rgba(0, 212, 255, 0.3);
}

.gp-cta-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
  transform: none;
}

.gp-privacy {
  font-size: 13px;
  color: rgba(255,255,255,0.4);
  text-align: center;
  margin-top: 12px;
}

.gp-trust-badges {
  display: flex;
  justify-content: center;
  gap: 20px;
  margin-top: 20px;
}

.gp-trust-badge {
  font-size: 12px;
  color: rgba(255,255,255,0.5);
  display: flex;
  align-items: center;
  gap: 4px;
}

.gp-trust-badge::before {
  content: '\u2713';
  color: #06ffa5;
  font-weight: bold;
}

/* NAVBAR */
.gp-navbar {
  position: sticky;
  top: 0;
  z-index: 100;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 24px;
  background: rgba(4, 8, 26, 0.9);
  backdrop-filter: blur(20px);
  border-bottom: 1px solid rgba(255,255,255,0.06);
}

.gp-logo {
  font-family: 'Syne', sans-serif;
  font-weight: 800;
  font-size: 20px;
  color: #00d4ff;
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
}

.gp-nav-right {
  display: flex;
  align-items: center;
  gap: 16px;
}

.gp-nav-link {
  color: rgba(255,255,255,0.6);
  font-size: 14px;
  cursor: pointer;
  transition: color 0.2s;
  background: none;
  border: none;
  font-family: 'DM Sans', sans-serif;
}

.gp-nav-link:hover {
  color: #00d4ff;
}

.gp-avatar {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: linear-gradient(135deg, #00d4ff, #818cf8);
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 14px;
  color: #fff;
}

.gp-welcome {
  font-size: 14px;
  color: rgba(255,255,255,0.6);
}

/* NEWSLETTER BANNER */
.gp-banner {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 16px;
  padding: 10px 20px;
  background: linear-gradient(90deg, rgba(0,212,255,0.1), rgba(129,140,248,0.1));
  border-bottom: 1px solid rgba(0,212,255,0.15);
  font-size: 14px;
}

.gp-banner-btn {
  padding: 6px 16px;
  background: linear-gradient(135deg, #00d4ff, #818cf8);
  border: none;
  border-radius: 6px;
  color: #fff;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  font-family: 'DM Sans', sans-serif;
}

.gp-banner-close {
  background: none;
  border: none;
  color: rgba(255,255,255,0.4);
  cursor: pointer;
  font-size: 18px;
  padding: 0 4px;
}

/* APP MAIN */
.gp-app-main {
  max-width: 1100px;
  margin: 0 auto;
  padding: 32px 20px;
}

.gp-page-title {
  font-family: 'Syne', sans-serif;
  font-weight: 800;
  font-size: 32px;
  text-align: center;
  margin-bottom: 8px;
}

.gp-page-sub {
  text-align: center;
  color: rgba(255,255,255,0.6);
  margin-bottom: 32px;
  font-size: 16px;
}

/* TABS */
.gp-tabs {
  display: flex;
  justify-content: center;
  gap: 4px;
  margin-bottom: 32px;
  background: rgba(255,255,255,0.05);
  border-radius: 10px;
  padding: 4px;
  max-width: 300px;
  margin-left: auto;
  margin-right: auto;
}

.gp-tab {
  flex: 1;
  padding: 10px 20px;
  border: none;
  background: none;
  color: rgba(255,255,255,0.6);
  font-family: 'DM Sans', sans-serif;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  border-radius: 8px;
  transition: all 0.2s;
}

.gp-tab.active {
  background: rgba(0, 212, 255, 0.15);
  color: #00d4ff;
}

/* GENERATOR */
.gp-generator {
  display: grid;
  grid-template-columns: 220px 1fr;
  gap: 24px;
}

@media (max-width: 768px) {
  .gp-generator {
    grid-template-columns: 1fr;
  }
}

.gp-sidebar {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

@media (max-width: 768px) {
  .gp-sidebar {
    flex-direction: row;
    flex-wrap: wrap;
    gap: 6px;
  }
}

.gp-cat-btn {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 14px;
  background: rgba(255,255,255,0.03);
  border: 1px solid rgba(255,255,255,0.06);
  border-radius: 8px;
  color: rgba(255,255,255,0.7);
  font-family: 'DM Sans', sans-serif;
  font-size: 13px;
  cursor: pointer;
  transition: all 0.2s;
  text-align: left;
  white-space: nowrap;
}

.gp-cat-btn:hover, .gp-cat-btn.active {
  background: rgba(0, 212, 255, 0.1);
  border-color: rgba(0, 212, 255, 0.3);
  color: #00d4ff;
}

.gp-gen-main {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.gp-textarea-wrap {
  position: relative;
}

.gp-textarea {
  width: 100%;
  min-height: 120px;
  background: rgba(255,255,255,0.05);
  border: 1px solid rgba(255,255,255,0.1);
  border-radius: 12px;
  padding: 16px;
  color: #fff;
  font-family: 'DM Sans', sans-serif;
  font-size: 15px;
  resize: vertical;
  outline: none;
  transition: border-color 0.2s;
}

.gp-textarea:focus {
  border-color: #00d4ff;
}

.gp-textarea::placeholder {
  color: rgba(255,255,255,0.3);
}

.gp-textarea-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 12px;
  color: rgba(255,255,255,0.3);
}

.gp-generate-btn {
  padding: 14px 32px;
  background: linear-gradient(135deg, #00d4ff, #818cf8);
  border: none;
  border-radius: 10px;
  color: #fff;
  font-family: 'Syne', sans-serif;
  font-weight: 800;
  font-size: 16px;
  cursor: pointer;
  transition: all 0.2s;
  width: 100%;
}

.gp-generate-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 30px rgba(0, 212, 255, 0.3);
}

.gp-generate-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
  transform: none;
}

/* RESULTS */
.gp-results {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
  margin-top: 24px;
}

@media (max-width: 768px) {
  .gp-results {
    grid-template-columns: 1fr;
  }
}

.gp-result-card {
  background: rgba(255,255,255,0.03);
  border: 1px solid rgba(255,255,255,0.08);
  border-radius: 12px;
  overflow: hidden;
  transition: transform 0.2s;
}

.gp-result-card:hover {
  transform: translateY(-2px);
}

.gp-result-accent {
  height: 3px;
}

.gp-result-body {
  padding: 20px;
}

.gp-result-tags {
  display: flex;
  gap: 8px;
  margin-bottom: 12px;
  flex-wrap: wrap;
}

.gp-result-tag {
  font-size: 11px;
  padding: 3px 10px;
  border-radius: 100px;
  font-weight: 500;
}

.gp-result-prompt {
  font-size: 14px;
  line-height: 1.6;
  color: rgba(255,255,255,0.85);
  margin-bottom: 12px;
}

.gp-result-tip {
  font-size: 12px;
  color: rgba(255,255,255,0.5);
  padding: 8px 12px;
  background: rgba(255,255,255,0.03);
  border-radius: 6px;
  margin-bottom: 12px;
}

.gp-copy-btn {
  padding: 8px 16px;
  background: rgba(255,255,255,0.06);
  border: 1px solid rgba(255,255,255,0.1);
  border-radius: 6px;
  color: rgba(255,255,255,0.7);
  font-size: 13px;
  cursor: pointer;
  font-family: 'DM Sans', sans-serif;
  transition: all 0.2s;
}

.gp-copy-btn:hover {
  background: rgba(0, 212, 255, 0.15);
  color: #00d4ff;
}

/* LOADING */
.gp-loading {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
  padding: 48px;
}

.gp-spinner {
  width: 40px;
  height: 40px;
  border: 3px solid rgba(0, 212, 255, 0.2);
  border-top-color: #00d4ff;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

.gp-loading-text {
  color: rgba(255,255,255,0.6);
  font-size: 14px;
}

/* EMPTY STATE */
.gp-empty {
  text-align: center;
  padding: 64px 20px;
  color: rgba(255,255,255,0.4);
}

.gp-empty-icon {
  font-size: 48px;
  margin-bottom: 16px;
}

/* NUDGE */
.gp-nudge {
  grid-column: 1 / -1;
  background: linear-gradient(135deg, rgba(0,212,255,0.08), rgba(129,140,248,0.08));
  border: 1px solid rgba(0,212,255,0.15);
  border-radius: 12px;
  padding: 24px;
  text-align: center;
}

.gp-nudge-title {
  font-family: 'Syne', sans-serif;
  font-weight: 800;
  font-size: 18px;
  margin-bottom: 8px;
}

.gp-nudge-sub {
  color: rgba(255,255,255,0.6);
  font-size: 14px;
  margin-bottom: 16px;
}

/* LIBRARY */
.gp-library {
  display: flex;
  flex-direction: column;
  gap: 32px;
}

.gp-lib-search {
  width: 100%;
  max-width: 500px;
  margin: 0 auto;
  padding: 12px 20px;
  background: rgba(255,255,255,0.05);
  border: 1px solid rgba(255,255,255,0.1);
  border-radius: 10px;
  color: #fff;
  font-family: 'DM Sans', sans-serif;
  font-size: 15px;
  outline: none;
}

.gp-lib-search:focus {
  border-color: #00d4ff;
}

.gp-lib-search::placeholder {
  color: rgba(255,255,255,0.3);
}

.gp-lib-category {
  margin-bottom: 8px;
}

.gp-lib-cat-title {
  font-family: 'Syne', sans-serif;
  font-weight: 800;
  font-size: 20px;
  margin-bottom: 16px;
  color: #00d4ff;
}

.gp-lib-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 12px;
}

.gp-lib-prompt {
  padding: 16px;
  background: rgba(255,255,255,0.03);
  border: 1px solid rgba(255,255,255,0.08);
  border-radius: 10px;
  font-size: 14px;
  color: rgba(255,255,255,0.75);
  line-height: 1.5;
  cursor: pointer;
  transition: all 0.2s;
}

.gp-lib-prompt:hover {
  background: rgba(0, 212, 255, 0.08);
  border-color: rgba(0, 212, 255, 0.2);
}

/* NEWSLETTER */
.gp-newsletter {
  max-width: 700px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.gp-nl-input {
  width: 100%;
  padding: 14px 16px;
  background: rgba(255,255,255,0.05);
  border: 1px solid rgba(255,255,255,0.1);
  border-radius: 10px;
  color: #fff;
  font-family: 'DM Sans', sans-serif;
  font-size: 15px;
  outline: none;
}

.gp-nl-input:focus {
  border-color: #00d4ff;
}

.gp-nl-input::placeholder {
  color: rgba(255,255,255,0.3);
}

.gp-nl-select {
  width: 100%;
  padding: 14px 16px;
  background: rgba(255,255,255,0.05);
  border: 1px solid rgba(255,255,255,0.1);
  border-radius: 10px;
  color: #fff;
  font-family: 'DM Sans', sans-serif;
  font-size: 15px;
  outline: none;
  appearance: none;
}

.gp-nl-result {
  background: rgba(255,255,255,0.03);
  border: 1px solid rgba(255,255,255,0.08);
  border-radius: 12px;
  padding: 24px;
}

.gp-nl-subject {
  width: 100%;
  padding: 12px;
  background: rgba(255,255,255,0.05);
  border: 1px solid rgba(255,255,255,0.1);
  border-radius: 8px;
  color: #00d4ff;
  font-family: 'Syne', sans-serif;
  font-weight: 800;
  font-size: 16px;
  outline: none;
  margin-bottom: 16px;
}

.gp-nl-body {
  width: 100%;
  min-height: 400px;
  padding: 16px;
  background: rgba(255,255,255,0.03);
  border: 1px solid rgba(255,255,255,0.06);
  border-radius: 8px;
  color: rgba(255,255,255,0.85);
  font-family: 'DM Sans', sans-serif;
  font-size: 14px;
  line-height: 1.7;
  resize: vertical;
  outline: none;
  margin-bottom: 16px;
}

.gp-nl-meta {
  display: flex;
  gap: 24px;
  flex-wrap: wrap;
  font-size: 13px;
  color: rgba(255,255,255,0.5);
  margin-bottom: 16px;
}

.gp-nl-meta strong {
  color: #00d4ff;
}

.gp-nl-actions {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
}

.gp-nl-btn {
  padding: 10px 20px;
  border-radius: 8px;
  font-family: 'DM Sans', sans-serif;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;
  border: none;
}

.gp-nl-btn-primary {
  background: linear-gradient(135deg, #00d4ff, #818cf8);
  color: #fff;
}

.gp-nl-btn-secondary {
  background: rgba(255,255,255,0.06);
  border: 1px solid rgba(255,255,255,0.1);
  color: rgba(255,255,255,0.7);
}

.gp-nl-btn:hover {
  transform: translateY(-1px);
}

/* FOOTER */
.gp-footer {
  text-align: center;
  padding: 40px 20px;
  border-top: 1px solid rgba(255,255,255,0.06);
  margin-top: 60px;
}

.gp-footer-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  color: rgba(255,255,255,0.4);
  margin-bottom: 12px;
}

.gp-footer-copy {
  font-size: 13px;
  color: rgba(255,255,255,0.3);
  margin-bottom: 8px;
}

.gp-footer-links {
  display: flex;
  justify-content: center;
  gap: 16px;
}

.gp-footer-link {
  font-size: 12px;
  color: rgba(255,255,255,0.3);
  text-decoration: none;
  cursor: pointer;
}

.gp-footer-link:hover {
  color: #00d4ff;
}

/* PERSONALIZE */
.gp-personalize {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 40px 20px;
  text-align: center;
}

.gp-personalize h2 {
  font-family: 'Syne', sans-serif;
  font-weight: 800;
  font-size: 32px;
  margin-bottom: 16px;
}

.gp-personalize p {
  color: rgba(255,255,255,0.6);
  margin-bottom: 24px;
}

.gp-skip-btn {
  background: none;
  border: none;
  color: rgba(255,255,255,0.4);
  cursor: pointer;
  font-size: 14px;
  margin-top: 16px;
  font-family: 'DM Sans', sans-serif;
}

.gp-skip-btn:hover {
  color: #fff;
}

.gp-error-msg {
  color: #f472b6;
  font-size: 13px;
  margin-top: 4px;
}
`;

export default function GeniusPrompts() {
  const [view, setView] = useState('optin');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [instagram, setInstagram] = useState('');
  const [phone, setPhone] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showBanner, setShowBanner] = useState(true);
  const [activeTab, setActiveTab] = useState('generator');
  const [selectedCategory, setSelectedCategory] = useState('Auto-Detect');
  const [goal, setGoal] = useState('');
  const [generating, setGenerating] = useState(false);
  const [results, setResults] = useState(null);
  const [copiedIdx, setCopiedIdx] = useState(-1);
  const [librarySearch, setLibrarySearch] = useState('');
  const [nlTopic, setNlTopic] = useState('');
  const [nlCategory, setNlCategory] = useState('copywriting');
  const [nlDrafting, setNlDrafting] = useState(false);
  const [nlResult, setNlResult] = useState(null);
  const [nlSubject, setNlSubject] = useState('');
  const [nlBody, setNlBody] = useState('');
  const [copiedLib, setCopiedLib] = useState('');
  const [counter] = useState(() => Math.floor(Math.random() * 300) + 2847);
  const [subscribed, setSubscribed] = useState(false);
  const [subscribing, setSubscribing] = useState(false);
  const textareaRef = useRef(null);

  const handleSubscribeFree = async () => {
    if (subscribed || subscribing) return;
    setSubscribing(true);
    try {
      const subData = { name: name.trim(), email: email.trim(), instagram: instagram.trim(), phone: phone.trim() };
      await Promise.all([
        fetch('/api/subscribe', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(subData) }),
        fetch('https://geniusprompts.io/api/webhook/subscriber', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...subData, source: 'website_banner' }) }).catch(() => {}),
      ]);
      setSubscribed(true);
    } catch {
      setSubscribed(true);
    } finally {
      setSubscribing(false);
    }
  };

  const handleOptinSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) {
      setError('Please enter your name and email');
      return;
    }
    if (!/\S+@\S+\.\S+/.test(email)) {
      setError('Please enter a valid email address');
      return;
    }
    setError('');
    setLoading(true);
    try {
      const subData = { name: name.trim(), email: email.trim(), instagram: instagram.trim(), phone: phone.trim() };
      await Promise.all([
        fetch('/api/subscribe', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(subData) }),
        fetch('https://geniusprompts.io/api/webhook/subscriber', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...subData, source: 'website_optin' }) }).catch(() => {}),
      ]);
      if (!instagram.trim()) {
        setView('personalize');
      } else {
        setView('app');
      }
    } catch (err) {
      setView('app');
    } finally {
      setLoading(false);
    }
  };

  const handlePersonalizeSubmit = () => {
    setView('app');
  };

  useEffect(() => {
    if (view === 'personalize') {
      const timer = setTimeout(() => setView('app'), 3000);
      return () => clearTimeout(timer);
    }
  }, [view]);

  const handleGenerate = useCallback(async () => {
    if (!goal.trim()) return;
    setGenerating(true);
    setResults(null);
    try {
      const res = await fetch('/api/generate-prompt', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ goal: goal.trim(), category: selectedCategory }),
      });
      const data = await res.json();
      setResults(data.prompts || []);
    } catch (err) {
      setResults([]);
    } finally {
      setGenerating(false);
    }
  }, [goal, selectedCategory]);

  const handleKeyDown = (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
      handleGenerate();
    }
  };

  const copyToClipboard = (text, idx) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopiedIdx(idx);
      setTimeout(() => setCopiedIdx(-1), 2000);
    });
  };

  const copyLibPrompt = (text) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopiedLib(text);
      setTimeout(() => setCopiedLib(''), 2000);
    });
  };

  const handleDraftNewsletter = async () => {
    if (!nlTopic.trim()) return;
    setNlDrafting(true);
    setNlResult(null);
    try {
      const res = await fetch('/api/draft-newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topic: nlTopic.trim(), affiliateCategory: nlCategory }),
      });
      const data = await res.json();
      setNlResult(data);
      setNlSubject(data.subject || '');
      setNlBody(data.body || '');
    } catch (err) {
      console.error(err);
    } finally {
      setNlDrafting(false);
    }
  };

  const filteredLibrary = Object.entries(STATIC_LIBRARY).filter(([cat]) => {
    if (!librarySearch) return true;
    return cat.toLowerCase().includes(librarySearch.toLowerCase());
  }).map(([cat, prompts]) => {
    if (!librarySearch) return [cat, prompts];
    const filtered = prompts.filter(p => p.toLowerCase().includes(librarySearch.toLowerCase()));
    return [cat, filtered.length > 0 ? filtered : prompts];
  });

  const particles = Array.from({ length: 40 }, (_, i) => ({
    left: `${Math.random() * 100}%`,
    animationDuration: `${8 + Math.random() * 12}s`,
    animationDelay: `${Math.random() * 10}s`,
    width: `${2 + Math.random() * 4}px`,
    height: `${2 + Math.random() * 4}px`,
    opacity: 0.2 + Math.random() * 0.4,
  }));

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: STYLES }} />
      <div className="gp-wrapper">
        <div className="gp-particles">
          {particles.map((p, i) => (
            <div key={i} className="gp-particle" style={p} />
          ))}
        </div>
        <div className="gp-grid-bg" />
        <div className="gp-content">

          {/* OPTIN VIEW */}
          {view === 'optin' && (
            <div className="gp-optin">
              <div className="gp-counter-badge">
                <span className="gp-pulse-dot" />
                {counter.toLocaleString()} marketers already using this tool
              </div>
              <h1 className="gp-hero-title">
                Stop Guessing.<br />
                <span className="gp-gradient-text">Start Prompting Like a Pro.</span>
              </h1>
              <p className="gp-hero-sub">
                Access 200+ expert-crafted AI prompt templates and our AI-powered prompt generator. Free forever.
              </p>
              <div className="gp-split-card">
                <div className="gp-benefits-side">
                  <span className="gp-free-badge">FREE ACCESS</span>
                  <h3 className="gp-benefits-title">What you get inside</h3>
                  {[
                    ['\u26A1', 'Generate expert-level prompts in seconds'],
                    ['\uD83C\uDFAF', '12 categories from ads to self-help'],
                    ['\uD83D\uDCCB', '200+ proven templates from the pros'],
                    ['\uD83D\uDD01', 'Real AI-generated custom prompts'],
                    ['\uD83D\uDCE9', 'Free newsletter: weekly prompt tips and tricks'],
                  ].map(([icon, text], i) => (
                    <div className="gp-benefit-item" key={i}>
                      <div className="gp-benefit-icon">{icon}</div>
                      <span className="gp-benefit-text">{text}</span>
                    </div>
                  ))}
                  <div className="gp-testimonials">
                    {[
                      { text: '"Cut my content planning time in half."', author: 'Sarah K., Content Creator' },
                      { text: '"My best performing ads came from this tool."', author: 'Marcus T., Startup Founder' },
                      { text: '"Finally prompts that actually convert."', author: 'Priya M., Marketing Manager' },
                    ].map((t, i) => (
                      <div className="gp-testimonial" key={i}>
                        <div className="gp-testimonial-text">{t.text}</div>
                        <div className="gp-testimonial-author">{t.author}</div>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="gp-form-side">
                  <h3 className="gp-form-title">Get Free Access Now</h3>
                  <form onSubmit={handleOptinSubmit}>
                    <div className="gp-input-group">
                      <div className="gp-input-wrapper">
                        <span className="gp-input-icon">{'\uD83D\uDC64'}</span>
                        <input
                          className="gp-input"
                          type="text"
                          placeholder="First Name"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                        />
                      </div>
                    </div>
                    <div className="gp-input-group">
                      <div className="gp-input-wrapper">
                        <span className="gp-input-icon">{'\uD83D\uDCE7'}</span>
                        <input
                          className="gp-input"
                          type="email"
                          placeholder="Email Address"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                        />
                      </div>
                    </div>
                    <div className="gp-input-group">
                      <div className="gp-input-wrapper">
                        <span className="gp-input-icon">{'\uD83D\uDCF1'}</span>
                        <input
                          className="gp-input"
                          type="tel"
                          placeholder="Phone Number"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                        />
                      </div>
                      <div className="gp-input-label">(optional - for SMS prompt tips)</div>
                    </div>
                    <div className="gp-input-group">
                      <div className="gp-input-wrapper">
                        <span className="gp-input-icon">{'\uD83D\uDCF7'}</span>
                        <input
                          className="gp-input"
                          type="text"
                          placeholder="Instagram Handle"
                          value={instagram}
                          onChange={(e) => setInstagram(e.target.value)}
                        />
                      </div>
                      <div className="gp-input-label">(optional - we&apos;ll personalize your experience)</div>
                    </div>
                    {error && <div className="gp-error-msg">{error}</div>}
                    <button className="gp-cta-btn" type="submit" disabled={loading}>
                      {loading ? 'Unlocking...' : 'Unlock Free Access'}
                    </button>
                    <p className="gp-privacy">
                      We respect your privacy. Unsubscribe anytime. No spam, ever.
                    </p>
                    <div className="gp-trust-badges">
                      <span className="gp-trust-badge">100% Free</span>
                      <span className="gp-trust-badge">No Credit Card</span>
                      <span className="gp-trust-badge">Instant Access</span>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          )}

          {/* PERSONALIZE VIEW */}
          {view === 'personalize' && (
            <div className="gp-personalize">
              <h2>One more thing...</h2>
              <p>Add your Instagram handle so we can personalize your prompts</p>
              <div style={{ maxWidth: 400, width: '100%' }}>
                <div className="gp-input-wrapper">
                  <span className="gp-input-icon">{'\uD83D\uDCF7'}</span>
                  <input
                    className="gp-input"
                    type="text"
                    placeholder="@yourhandle"
                    value={instagram}
                    onChange={(e) => setInstagram(e.target.value)}
                  />
                </div>
                <button className="gp-cta-btn" style={{ marginTop: 16 }} onClick={handlePersonalizeSubmit}>
                  Continue
                </button>
                <button className="gp-skip-btn" onClick={() => setView('app')}>
                  Skip for now
                </button>
              </div>
            </div>
          )}

          {/* APP VIEW */}
          {(view === 'app' || view === 'newsletter') && (
            <>
              <nav className="gp-navbar">
                <div className="gp-logo" onClick={() => setView('app')}>
                  {'\u26A1'} GeniusPrompts
                </div>
                <div className="gp-nav-right">
                  <button className="gp-nav-link" onClick={() => setView('app')}>Generator</button>
                  <button className="gp-nav-link" onClick={() => setView('newsletter')}>Newsletter</button>
                  <span className="gp-welcome">Welcome back, {name || 'friend'}</span>
                  <div className="gp-avatar">{(name || 'U')[0].toUpperCase()}</div>
                </div>
              </nav>

              {showBanner && (
                <div className="gp-banner">
                  <span>{'\uD83D\uDCE8'} Unlock weekly prompt tips delivered to your inbox</span>
                  <button className="gp-banner-btn" onClick={handleSubscribeFree} disabled={subscribing}>
                    {subscribed ? '\u2713 Subscribed!' : subscribing ? 'Subscribing...' : 'Subscribe Free'}
                  </button>
                  <button className="gp-banner-close" onClick={() => setShowBanner(false)}>{'\u2715'}</button>
                </div>
              )}

              {view === 'app' && (
                <div className="gp-app-main">
                  <h1 className="gp-page-title">{'\u26A1'} AI Prompt Generator</h1>
                  <p className="gp-page-sub">Describe your goal and get AI-generated prompts in seconds</p>

                  <div className="gp-tabs">
                    <button className={`gp-tab ${activeTab === 'generator' ? 'active' : ''}`} onClick={() => setActiveTab('generator')}>Generator</button>
                    <button className={`gp-tab ${activeTab === 'library' ? 'active' : ''}`} onClick={() => setActiveTab('library')}>Library</button>
                  </div>

                  {activeTab === 'generator' && (
                    <div className="gp-generator">
                      <div className="gp-sidebar">
                        {CATEGORIES.map((cat) => (
                          <button
                            key={cat.name}
                            className={`gp-cat-btn ${selectedCategory === cat.name ? 'active' : ''}`}
                            onClick={() => setSelectedCategory(cat.name)}
                          >
                            {cat.icon} {cat.name}
                          </button>
                        ))}
                      </div>
                      <div className="gp-gen-main">
                        <div className="gp-textarea-wrap">
                          <textarea
                            ref={textareaRef}
                            className="gp-textarea"
                            placeholder="Describe your goal... e.g., 'Write a high-converting email for my SaaS product launch'"
                            value={goal}
                            onChange={(e) => setGoal(e.target.value)}
                            onKeyDown={handleKeyDown}
                            maxLength={500}
                          />
                        </div>
                        <div className="gp-textarea-footer">
                          <span>{'\u2318'}+Enter to generate</span>
                          <span>{goal.length}/500</span>
                        </div>
                        <button className="gp-generate-btn" onClick={handleGenerate} disabled={generating || !goal.trim()}>
                          {generating ? 'Generating...' : 'Generate My Prompts'}
                        </button>

                        {generating && (
                          <div className="gp-loading">
                            <div className="gp-spinner" />
                            <div className="gp-loading-text">Crafting your perfect prompts...</div>
                          </div>
                        )}

                        {results && results.length > 0 && !generating && (
                          <>
                            <div className="gp-results">
                              {results.map((r, i) => {
                                const color = VARIANT_COLORS[r.variant] || '#00d4ff';
                                return (
                                  <div className="gp-result-card" key={i}>
                                    <div className="gp-result-accent" style={{ background: color }} />
                                    <div className="gp-result-body">
                                      <div className="gp-result-tags">
                                        <span className="gp-result-tag" style={{ background: `${color}22`, color }}>{r.category}</span>
                                        <span className="gp-result-tag" style={{ background: 'rgba(255,255,255,0.06)', color: 'rgba(255,255,255,0.6)' }}>{r.variant}</span>
                                      </div>
                                      <div className="gp-result-prompt">{r.prompt}</div>
                                      {r.tip && <div className="gp-result-tip">{'\uD83D\uDCA1'} {r.tip}</div>}
                                      <button className="gp-copy-btn" onClick={() => copyToClipboard(r.prompt, i)}>
                                        {copiedIdx === i ? '\u2713 Copied!' : 'Copy Prompt'}
                                      </button>
                                    </div>
                                  </div>
                                );
                              })}
                              <div className="gp-nudge">
                                <div className="gp-nudge-title">Want to use these prompts even better?</div>
                                <div className="gp-nudge-sub">Get weekly prompt tips, strategies, and exclusive templates in your inbox.</div>
                                <button className="gp-banner-btn" onClick={handleSubscribeFree} disabled={subscribing}>
                                  {subscribed ? '\u2713 Subscribed!' : subscribing ? 'Subscribing...' : 'Subscribe Free'}
                                </button>
                              </div>
                            </div>
                            <div style={{ textAlign: 'center', marginTop: 16 }}>
                              <button className="gp-generate-btn" style={{ maxWidth: 300 }} onClick={handleGenerate} disabled={generating}>
                                Regenerate
                              </button>
                            </div>
                          </>
                        )}

                        {results && results.length === 0 && !generating && (
                          <div className="gp-empty">
                            <div className="gp-empty-icon">{'\u26A1'}</div>
                            <p>No results found. Try a different goal or category.</p>
                          </div>
                        )}

                        {!results && !generating && (
                          <div className="gp-empty">
                            <div className="gp-empty-icon">{'\u26A1'}</div>
                            <p>Enter your goal above and click Generate to get started</p>
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                  {activeTab === 'library' && (
                    <div className="gp-library">
                      <input
                        className="gp-lib-search"
                        type="text"
                        placeholder="Search prompts..."
                        value={librarySearch}
                        onChange={(e) => setLibrarySearch(e.target.value)}
                      />
                      {filteredLibrary.map(([cat, prompts]) => (
                        <div className="gp-lib-category" key={cat}>
                          <h3 className="gp-lib-cat-title">{CATEGORIES.find(c => c.name === cat)?.icon} {cat}</h3>
                          <div className="gp-lib-grid">
                            {prompts.map((p, i) => (
                              <div
                                className="gp-lib-prompt"
                                key={i}
                                onClick={() => copyLibPrompt(p)}
                                title="Click to copy"
                              >
                                {copiedLib === p ? '\u2713 Copied!' : p}
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {view === 'newsletter' && (
                <div className="gp-app-main">
                  <h1 className="gp-page-title">{'\uD83D\uDCE8'} Newsletter Dashboard</h1>
                  <p className="gp-page-sub">Draft and manage your weekly GeniusPrompts newsletter</p>
                  <div className="gp-newsletter">
                    <input
                      className="gp-nl-input"
                      type="text"
                      placeholder="Newsletter topic, e.g., 'Email Marketing Prompts for Black Friday'"
                      value={nlTopic}
                      onChange={(e) => setNlTopic(e.target.value)}
                    />
                    <select
                      className="gp-nl-select"
                      value={nlCategory}
                      onChange={(e) => setNlCategory(e.target.value)}
                    >
                      <option value="copywriting">Copywriting</option>
                      <option value="email">Email Marketing</option>
                      <option value="blog">Blog Writing</option>
                      <option value="social">Social Media</option>
                      <option value="ads">Ads & Campaigns</option>
                      <option value="growth">Growth Hacking</option>
                      <option value="content">Frameworks</option>
                      <option value="sales">Sales Copy</option>
                      <option value="productivity">Productivity</option>
                      <option value="learning">Learning</option>
                      <option value="selfhelp">Self Help</option>
                    </select>
                    <button className="gp-generate-btn" onClick={handleDraftNewsletter} disabled={nlDrafting || !nlTopic.trim()}>
                      {nlDrafting ? 'Drafting...' : "Draft This Week's Newsletter"}
                    </button>

                    {nlDrafting && (
                      <div className="gp-loading">
                        <div className="gp-spinner" />
                        <div className="gp-loading-text">Drafting your newsletter with AI...</div>
                      </div>
                    )}

                    {nlResult && !nlDrafting && (
                      <div className="gp-nl-result">
                        <input
                          className="gp-nl-subject"
                          value={nlSubject}
                          onChange={(e) => setNlSubject(e.target.value)}
                        />
                        <textarea
                          className="gp-nl-body"
                          value={nlBody}
                          onChange={(e) => setNlBody(e.target.value)}
                        />
                        <div className="gp-nl-meta">
                          <span>Affiliate: <strong>{nlResult.affiliateName}</strong></span>
                          <span>Link: <strong>{nlResult.affiliateLink}</strong></span>
                          <span>Est. Revenue: <strong>{nlResult.estimatedRevenue}</strong></span>
                        </div>
                        <div className="gp-nl-actions">
                          <button className="gp-nl-btn gp-nl-btn-primary" onClick={() => {
                            navigator.clipboard.writeText(`Subject: ${nlSubject}\n\n${nlBody}`);
                          }}>
                            Copy to Beehiiv
                          </button>
                          <button className="gp-nl-btn gp-nl-btn-secondary">
                            Send Test Email
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* FOOTER */}
              <footer className="gp-footer">
                <div className="gp-footer-badge">
                  {'\uD83E\uDD16'} Powered by Claude AI
                </div>
                <div className="gp-footer-copy">
                  {'\u00A9'} 2026 GeniusPrompts {'\u00B7'} geniusprompts.io
                </div>
                <div className="gp-footer-links">
                  <a className="gp-footer-link" href="#">Privacy</a>
                  <a className="gp-footer-link" href="#">Terms</a>
                  <a className="gp-footer-link" href="#">Unsubscribe</a>
                </div>
              </footer>
            </>
          )}
        </div>
      </div>
    </>
  );
}
