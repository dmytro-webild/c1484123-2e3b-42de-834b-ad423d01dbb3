"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCTA from '@/components/sections/contact/ContactCTA';
import FaqDouble from '@/components/sections/faq/FaqDouble';
import FeatureCardTwelve from '@/components/sections/feature/FeatureCardTwelve';
import FooterLogoEmphasis from '@/components/sections/footer/FooterLogoEmphasis';
import HeroBillboard from '@/components/sections/hero/HeroBillboard';
import MetricCardOne from '@/components/sections/metrics/MetricCardOne';
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import ProductCardThree from '@/components/sections/product/ProductCardThree';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import TestimonialCardFifteen from '@/components/sections/testimonial/TestimonialCardFifteen';
import TextAbout from '@/components/sections/about/TextAbout';
import { DollarSign, Star, TrendingUp } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="bounce-effect"
        defaultTextAnimation="background-highlight"
        borderRadius="pill"
        contentWidth="compact"
        sizing="mediumLarge"
        background="aurora"
        cardStyle="gradient-mesh"
        primaryButtonStyle="primary-glow"
        secondaryButtonStyle="radial-glow"
        headingFontWeight="extrabold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingOverlay
      navItems={[
        {
          name: "Home",
          id: "#home",
        },
        {
          name: "Services",
          id: "#services",
        },
        {
          name: "Case Studies",
          id: "#case-studies",
        },
        {
          name: "Clients",
          id: "#clients",
        },
        {
          name: "Testimonials",
          id: "#testimonials",
        },
        {
          name: "Contact",
          id: "#contact",
        },
      ]}
      brandName="Socius Pro"
      button={{
        text: "Get a Quote",
        href: "#contact",
      }}
    />
  </div>

  <div id="home" data-section="home">
      <HeroBillboard
      background={{
        variant: "downward-rays-animated",
      }}
      title="Amplify Your Brand. Dominate Social Media."
      description="Socius Pro is a premium social media agency dedicated to crafting compelling digital narratives and driving measurable results for discerning brands worldwide."
      tag="Elevate Your Digital Presence"
      tagAnimation="opacity"
      buttons={[
        {
          text: "Get Started Now",
          href: "#contact",
        },
        {
          text: "View Our Work",
          href: "#case-studies",
        },
      ]}
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/attractive-blond-business-woman-white-shirt-eyeglasses-crossed-arms-grey-background_613910-13618.jpg",
          alt: "Sarah L.",
        },
        {
          src: "http://img.b2bpic.net/free-photo/confident-businessman-with-beard-smiling-camera-generated-by-ai_188544-33152.jpg",
          alt: "Michael B.",
        },
        {
          src: "http://img.b2bpic.net/free-photo/man-browsing-mobilephone-drinking-coffee_329181-14532.jpg",
          alt: "Jessica R.",
        },
        {
          src: "http://img.b2bpic.net/free-photo/portrait-young-handsome-businessman-wearing-suit-standing-with-crossed-arms-with-isolated-studio-white-background_1150-63675.jpg",
          alt: "David C.",
        },
        {
          src: "http://img.b2bpic.net/free-photo/pretty-blond-business-woman-standing-with-coffee-cup_23-2148095744.jpg",
          alt: "Pretty blond business woman standing with coffee cup",
        },
      ]}
      avatarText="Trusted by 100+ top brands."
      imageSrc="http://img.b2bpic.net/free-photo/business-person-hand-holding-financial-statistics-displayed-t_1150-772.jpg"
      imageAlt="Social Media Dashboard Interface"
      mediaAnimation="slide-up"
      marqueeItems={[
        {
          type: "text",
          text: "Brand Growth",
        },
        {
          type: "text",
          text: "Audience Engagement",
        },
        {
          type: "text",
          text: "Conversion Optimization",
        },
        {
          type: "text",
          text: "Strategic Vision",
        },
        {
          type: "text",
          text: "Measurable ROI",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <TextAbout
      useInvertedBackground={true}
      tag="About Socius Pro"
      tagAnimation="opacity"
      title="Your Partner in Digital Excellence"
      buttons={[
        {
          text: "Learn More About Us",
          href: "#",
        },
      ]}
      description="At Socius Pro, we don't just manage social media; we architect digital empires. With a blend of innovative strategies, data-driven insights, and creative content, we transform your online presence into a powerful engine for growth and engagement. Partner with us to unlock your brand's full social potential."
    />
  </div>

  <div id="services" data-section="services">
      <FeatureCardTwelve
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          id: "strategy",
          label: "Strategy & Planning",
          title: "Tailored Social Strategies",
          items: [
            "In-depth audience analysis",
            "Competitor benchmarking",
            "Custom campaign development",
            "Performance forecasting",
          ],
          buttons: [
            {
              text: "Discover More",
            },
          ],
        },
        {
          id: "content",
          label: "Content Creation",
          title: "Captivating Visual & Copy",
          items: [
            "High-quality graphic design",
            "Engaging video production",
            "Expert copywriting",
            "Multi-platform optimization",
          ],
          buttons: [
            {
              text: "Explore Creativity",
            },
          ],
        },
        {
          id: "management",
          label: "Community Management",
          title: "Active Engagement & Support",
          items: [
            "24/7 moderation & response",
            "Brand reputation management",
            "Influencer outreach programs",
            "Audience growth initiatives",
          ],
          buttons: [
            {
              text: "Engage Your Audience",
            },
          ],
        },
        {
          id: "ads",
          label: "Paid Social Advertising",
          title: "Targeted & Optimized Campaigns",
          items: [
            "Advanced audience targeting",
            "A/B testing & optimization",
            "Budget management",
            "Detailed performance reporting",
          ],
          buttons: [
            {
              text: "Boost Your Reach",
            },
          ],
        },
        {
          id: "analytics",
          label: "Analytics & Reporting",
          title: "Data-Driven Performance Insights",
          items: [
            "Real-time analytics dashboards",
            "Monthly performance reports",
            "ROI tracking & analysis",
            "Strategic recommendations",
          ],
          buttons: [
            {
              text: "View Insights",
            },
          ],
        },
        {
          id: "training",
          label: "Brand Storytelling",
          title: "Authentic Brand Narratives",
          items: [
            "Develop unique brand voice",
            "Craft compelling stories",
            "Humanize your brand online",
            "Build emotional connections",
          ],
          buttons: [
            {
              text: "Tell Your Story",
            },
          ],
        },
      ]}
      title="Our Premium Social Media Services"
      description="We offer a comprehensive suite of services designed to elevate your brand's presence across all social channels, ensuring maximum impact and ROI."
      tag="What We Offer"
      tagAnimation="opacity"
    />
  </div>

  <div id="case-studies" data-section="case-studies">
      <ProductCardThree
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="four-items-2x2-equal-grid"
      useInvertedBackground={true}
      products={[
        {
          id: "case-study-1",
          name: "Brand X: 300% Engagement Growth",
          price: "View Details",
          imageSrc: "http://img.b2bpic.net/free-photo/cyber-monday-celebration_23-2151835476.jpg",
          imageAlt: "Social media engagement growth chart",
        },
        {
          id: "case-study-2",
          name: "Startup Y: Viral Campaign Success",
          price: "View Details",
          imageSrc: "http://img.b2bpic.net/free-photo/creative-ideas-internet-learning-concept_53876-13766.jpg",
          imageAlt: "Viral social media post",
        },
        {
          id: "case-study-3",
          name: "E-commerce Z: 25% Conversion Boost",
          price: "View Details",
          imageSrc: "http://img.b2bpic.net/free-photo/data-analytics-tablet_23-2151957101.jpg",
          imageAlt: "E-commerce conversion funnel",
        },
        {
          id: "case-study-4",
          name: "Non-Profit A: Amplified Awareness",
          price: "View Details",
          imageSrc: "http://img.b2bpic.net/free-photo/multicultural-team-women-leaders-hold-online-conference-call_482257-119076.jpg",
          imageAlt: "Awareness campaign analytics",
        },
        {
          id: "case-study-5",
          name: "Service B: Elevated Lead Generation",
          price: "View Details",
          imageSrc: "http://img.b2bpic.net/free-photo/mother-daughter-casual-adorable-heppiness-life-concept_53876-31608.jpg",
          imageAlt: "Lead generation dashboard",
        },
        {
          id: "case-study-6",
          name: "Hospitality C: Global Reach Expansion",
          price: "View Details",
          imageSrc: "http://img.b2bpic.net/free-photo/global-environment-ecology-nature-community_53876-16500.jpg",
          imageAlt: "Global social media map",
        },
      ]}
      title="Our Impact: Proven Case Studies"
      description="Explore how Socius Pro has helped leading brands achieve extraordinary results through innovative social media strategies."
      tag="Success Stories"
      tagAnimation="opacity"
      buttons={[
        {
          text: "View All Case Studies",
          href: "#",
        },
      ]}
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardOne
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={false}
      metrics={[
        {
          id: "growth",
          value: "250%",
          title: "Average Client Growth",
          description: "Increase in followers and reach within the first 6 months.",
          icon: TrendingUp,
        },
        {
          id: "engagement",
          value: "3.5X",
          title: "Engagement Rate Boost",
          description: "Higher interaction rates across all key social platforms.",
          icon: Star,
        },
        {
          id: "roi",
          value: "120%",
          title: "Campaign ROI",
          description: "Average return on investment for our social ad campaigns.",
          icon: DollarSign,
        },
      ]}
      title="Quantifiable Social Impact"
      description="Our strategies deliver real, measurable results that drive business objectives."
      tag="Our Performance"
      tagAnimation="opacity"
    />
  </div>

  <div id="social-proof" data-section="social-proof">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={true}
      names={[
        "Google",
        "Meta",
        "TikTok",
        "X (Twitter)",
        "Spotify",
        "Microsoft",
        "Adobe",
        "Shopify",
        "Netflix",
        "Zoom",
      ]}
      title="Trusted by Industry Leaders"
      description="We partner with visionary brands to redefine their social media presence and achieve unparalleled success."
      tag="Our Esteemed Clients"
      tagAnimation="opacity"
      speed={50}
      showCard={false}
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardFifteen
      useInvertedBackground={false}
      testimonial="Socius Pro transformed our stagnant social media into our most powerful marketing channel. Their strategic approach and creative content drove unprecedented engagement and conversions. Truly a game-changer for our brand!"
      rating={5}
      author="Eleanor Vance, CEO of InnovateCorp"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/portrait-smiley-woman_23-2149022644.jpg",
          alt: "Eleanor Vance",
        },
        {
          src: "http://img.b2bpic.net/free-photo/portrait-bearded-black-man-wool-suit_613910-16435.jpg",
          alt: "Marcus Thorne",
        },
        {
          src: "http://img.b2bpic.net/free-photo/young-blonde-businesswoman-smiling-happy-standing-city_839833-16454.jpg",
          alt: "Sophia Perez",
        },
        {
          src: "http://img.b2bpic.net/free-photo/portrait-young-blond-woman-modern-female-model-sitting-outdoor-cafe-drinking-coffee-connects_1258-205387.jpg",
          alt: "Daniel Lee",
        },
        {
          src: "http://img.b2bpic.net/free-photo/indoor-portrait-glad-african-student-blue-shirt-standing-with-arms-crossed-while-his-university-friends-talking-beside-him-blissful-black-guy-spending-time-office-with-colleagues_197531-3858.jpg",
          alt: "Olivia Chen",
        },
        {
          src: "http://img.b2bpic.net/free-photo/portrait-businessman-conference-room-thinking-about-future_482257-25787.jpg",
          alt: "Alex Schmidt",
        },
      ]}
      ratingAnimation="blur-reveal"
      avatarsAnimation="slide-up"
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqDouble
      textboxLayout="default"
      useInvertedBackground={true}
      faqs={[
        {
          id: "1",
          title: "What makes Socius Pro different from other agencies?",
          content: "We combine cutting-edge AI-driven analytics with human creativity and a personalized approach. Our focus is on measurable ROI, transparent reporting, and building long-term partnerships, not just delivering services.",
        },
        {
          id: "2",
          title: "How do you measure campaign success?",
          content: "We track a comprehensive set of KPIs including engagement rates, follower growth, website traffic, lead generation, conversion rates, and overall brand sentiment. All data is provided in easy-to-understand reports and dashboards.",
        },
        {
          id: "3",
          title: "Can you work with my existing marketing team?",
          content: "Absolutely! We pride ourselves on seamless integration. We can collaborate closely with your internal team, act as an extension of your marketing department, or take full ownership of your social media efforts, depending on your needs.",
        },
        {
          id: "4",
          title: "What kind of results can I expect?",
          content: "While results vary by industry and specific goals, our clients typically see significant improvements in brand awareness, audience engagement, lead quality, and ultimately, sales. We set realistic expectations and work tirelessly to exceed them.",
        },
        {
          id: "5",
          title: "What social media platforms do you specialize in?",
          content: "We have expertise across all major platforms including Instagram, Facebook, TikTok, X (Twitter), LinkedIn, Pinterest, and YouTube. Our strategy determines the best platforms for your specific brand and audience.",
        },
        {
          id: "6",
          title: "How long does it take to see results?",
          content: "While foundational improvements can be seen within the first 1-3 months, significant growth and ROI typically manifest over 6-12 months as strategies mature and audience engagement deepens. Consistency is key in social media.",
        },
      ]}
      title="Frequently Asked Questions"
      description="Find answers to common questions about our social media services, processes, and what makes Socius Pro the right choice for your brand."
      tag="Your Questions Answered"
      tagAnimation="opacity"
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCTA
      useInvertedBackground={false}
      background={{
        variant: "radial-gradient",
      }}
      tag="Ready to Transform Your Social?"
      tagAnimation="opacity"
      title="Let's Build Your Digital Legacy."
      description="Partner with Socius Pro and unlock the true potential of your brand on social media. We're ready to create strategies that drive growth, engagement, and lasting impact. Contact us today for a personalized consultation."
      buttons={[
        {
          text: "Schedule a Consultation",
          href: "#",
        },
        {
          text: "Send Us an Email",
          href: "mailto:info@sociuspro.com",
        },
      ]}
      buttonAnimation="opacity"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoEmphasis
      columns={[
        {
          items: [
            {
              label: "Home",
              href: "#home",
            },
            {
              label: "About Us",
              href: "#about",
            },
            {
              label: "Services",
              href: "#services",
            },
            {
              label: "Case Studies",
              href: "#case-studies",
            },
          ],
        },
        {
          items: [
            {
              label: "Clients",
              href: "#clients",
            },
            {
              label: "Testimonials",
              href: "#testimonials",
            },
            {
              label: "FAQs",
              href: "#faq",
            },
            {
              label: "Contact",
              href: "#contact",
            },
          ],
        },
        {
          items: [
            {
              label: "Privacy Policy",
              href: "#",
            },
            {
              label: "Terms of Service",
              href: "#",
            },
            {
              label: "Careers",
              href: "#",
            },
          ],
        },
      ]}
      logoText="Socius Pro"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
