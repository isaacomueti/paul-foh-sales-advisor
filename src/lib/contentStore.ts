// Content Store - localStorage-based content management for admin editing

import { useState, useEffect } from "react";

export interface SiteContent {
  hero: {
    badge: string;
    headline: string;
    subheadline: string;
    description: string;
  };
  stats: {
    subscribers: string;
    episodes: string;
    articles: string;
  };
  aboutPreview: {
    title: string;
    description: string;
  };
  testimonials: Array<{
    id: string;
    quote: string;
    author: string;
    role: string;
  }>;
  featuredVideos: Array<{
    id: string;
    youtubeId: string;
    title: string;
  }>;
  podcast: {
    title: string;
    description: string;
    episodeCount: string;
  };
  newsletter: {
    title: string;
    description: string;
  };
  externalLinks: {
    substackUrl: string;
    selarUrl: string;
    calendarUrl: string;
    linkedinUrl: string;
    twitterUrl: string;
    instagramUrl: string;
    youtubeUrl: string;
  };
}

export const defaultContent: SiteContent = {
  hero: {
    badge: "Sales Advisor • Corporate Trainer • Business Coach",
    headline: "Close More Deals. Build Winning Teams.",
    subheadline: "Sales Unplugged Podcast Host",
    description: "I help entrepreneurs, sales professionals, and businesses master the art of selling—through training, coaching, and actionable insights that drive real results.",
  },
  stats: {
    subscribers: "10000",
    episodes: "100",
    articles: "200",
  },
  aboutPreview: {
    title: "Transforming Sales Across Africa & Beyond",
    description: "With years of experience training sales teams and coaching business owners, I've helped countless professionals transform their approach to selling. My philosophy is simple: sales is about solving problems and building relationships, not pushing products.",
  },
  testimonials: [
    {
      id: "1",
      quote: "Paul's training transformed how our entire sales team approaches client relationships. Our close rate improved by 40% in just three months.",
      author: "Amara Okonkwo",
      role: "Sales Director, TechCorp Nigeria",
    },
    {
      id: "2",
      quote: "The strategies I learned from Paul's coaching sessions helped me double my revenue. His practical approach makes complex sales concepts easy to implement.",
      author: "David Mensah",
      role: "Founder, Mensah Consulting",
    },
    {
      id: "3",
      quote: "Paul doesn't just teach sales—he transforms mindsets. Our team now approaches every interaction with confidence and purpose.",
      author: "Fatima Al-Hassan",
      role: "CEO, GrowthHub Africa",
    },
  ],
  featuredVideos: [
    {
      id: "1",
      youtubeId: "dQw4w9WgXcQ",
      title: "5 Sales Strategies That Actually Work",
    },
    {
      id: "2",
      youtubeId: "dQw4w9WgXcQ",
      title: "How to Handle Sales Objections",
    },
  ],
  podcast: {
    title: "Sales Unplugged Podcast",
    description: "Weekly episodes featuring raw, unfiltered conversations about sales, business, and success. No fluff, just actionable insights you can implement today.",
    episodeCount: "100+",
  },
  newsletter: {
    title: "The FOH Letters",
    description: "Weekly insights on sales, business growth, and personal development delivered straight to your inbox. Join 10,000+ subscribers who are leveling up their sales game.",
  },
  externalLinks: {
    substackUrl: "https://paulfoh.substack.com",
    selarUrl: "https://selar.co/paulfoh",
    calendarUrl: "https://calendly.com/paulfoh",
    linkedinUrl: "https://linkedin.com/in/paulfoh",
    twitterUrl: "https://twitter.com/paulfoh",
    instagramUrl: "https://instagram.com/paulfoh",
    youtubeUrl: "https://youtube.com/@paulfoh",
  },
};

const STORAGE_KEY = "paulfoh_site_content";

export function getContent(): SiteContent {
  if (typeof window === "undefined") return defaultContent;
  
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      // Merge with defaults to ensure all fields exist
      return {
        ...defaultContent,
        ...parsed,
        hero: { ...defaultContent.hero, ...parsed.hero },
        stats: { ...defaultContent.stats, ...parsed.stats },
        aboutPreview: { ...defaultContent.aboutPreview, ...parsed.aboutPreview },
        testimonials: parsed.testimonials || defaultContent.testimonials,
        featuredVideos: parsed.featuredVideos || defaultContent.featuredVideos,
        podcast: { ...defaultContent.podcast, ...parsed.podcast },
        newsletter: { ...defaultContent.newsletter, ...parsed.newsletter },
        externalLinks: { ...defaultContent.externalLinks, ...parsed.externalLinks },
      };
    }
  } catch (error) {
    console.error("Error reading content from localStorage:", error);
  }
  
  return defaultContent;
}

export function saveContent(content: Partial<SiteContent>): void {
  if (typeof window === "undefined") return;
  
  try {
    const current = getContent();
    const updated = {
      ...current,
      ...content,
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    
    // Dispatch custom event to notify components of content change
    window.dispatchEvent(new CustomEvent("content-updated"));
  } catch (error) {
    console.error("Error saving content to localStorage:", error);
  }
}

export function resetContent(): void {
  if (typeof window === "undefined") return;
  localStorage.removeItem(STORAGE_KEY);
  window.dispatchEvent(new CustomEvent("content-updated"));
}

// React hook for using content with auto-refresh
export function useContent(): SiteContent {
  const [content, setContent] = useState<SiteContent>(getContent);

  useEffect(() => {
    const handleUpdate = () => {
      setContent(getContent());
    };

    window.addEventListener("content-updated", handleUpdate);
    return () => window.removeEventListener("content-updated", handleUpdate);
  }, []);

  return content;
}
