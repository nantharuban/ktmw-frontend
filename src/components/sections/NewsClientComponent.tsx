"use client";

import React, { useState, useEffect } from "react";
import {
  Search,
  Calendar,
  User,
  ChevronRight,
  Filter,
  Bell,
} from "lucide-react";

// Types
interface NewsArticle {
  id: number;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  date: string;
  author: string;
  image: string;
  featured: boolean;
  tags: string[];
}

// Static data with full content
const newsArticles: NewsArticle[] = [
  {
    id: 1,
    title: "Annual Sports Day 2025 - Outstanding Achievements",
    excerpt:
      "Our students showcased exceptional talent and sportsmanship during the annual sports day, setting new records in multiple events.",
    content:
      "The Annual Sports Day 2025 at KTMV was a spectacular display of athletic prowess and school spirit. Our students participated across 15 different sporting events, from track and field to team sports.\n\nHighlights of the Day:\n• Grade 10 student Priya Sharma broke the 100m sprint record with a time of 12.8 seconds\n• Our school cricket team won the inter-school championship for the third consecutive year\n• The cultural performances between events showcased Tamil traditional dances\n• Over 500 students participated across all age categories\n\nWinners by Category:\n- Junior Boys (Grades 6-8): House Red\n- Junior Girls (Grades 6-8): House Blue\n- Senior Boys (Grades 9-11): House Yellow\n- Senior Girls (Grades 9-11): House Green\n\nThe event was graced by local dignitaries and parents who cheered enthusiastically for all participants.",
    category: "Sports",
    date: "September 5, 2025",
    author: "Sports Department",
    image: "https://via.placeholder.com/400x250/7c3aed/ffffff?text=Sports+Day",
    featured: true,
    tags: ["sports", "achievements", "students"],
  },
  {
    id: 2,
    title: "New Computer Lab Inauguration",
    excerpt:
      "State-of-the-art computer laboratory with 30 modern workstations has been inaugurated to enhance digital literacy.",
    content:
      "KTMV proudly inaugurated its new state-of-the-art computer laboratory, marking a significant milestone in our commitment to digital education.\n\nLab Specifications:\n• 30 modern workstations with latest processors and 8GB RAM\n• High-speed fiber internet connectivity (100 Mbps)\n• Interactive smart board for demonstrations\n• Specialized software for coding, design, and academic research\n• Air-conditioned environment for optimal learning conditions\n\nEducational Programs:\nThe new lab will support enhanced curriculum in Computer Science, Programming, Digital Design, and Research projects. Students from Grade 6 to Advanced Level will have scheduled sessions.",
    category: "Academics",
    date: "September 3, 2025",
    author: "IT Department",
    image:
      "https://via.placeholder.com/400x250/7c3aed/ffffff?text=Computer+Lab",
    featured: true,
    tags: ["technology", "infrastructure", "academics"],
  },
  {
    id: 3,
    title: "Science Exhibition Winners Announced",
    excerpt:
      "Grade 10 students secured top positions in the district-level science exhibition with innovative projects.",
    content:
      "Our Grade 10 students have made KTMV proud by securing top positions in the District Science Exhibition 2025.\n\nAward Winners:\n🥇 First Place: 'Solar-Powered Water Purification System' by Arun Kumar, Meera Patel, Sanjay Reddy\n🥈 Second Place: 'AI-Powered Plant Disease Detection' by Kavitha Nair, Ravi Shankar\n🥉 Third Place: 'Biodegradable Plastic from Fruit Waste' by Deepika Suresh, Mohammed Ali\n\nSpecial Recognition:\n• Most Creative Project: 'Automatic Irrigation System' by Vishnu Priya\n• Best Presentation: 'Wind Energy Optimization' by Harini Das\n\nWinning projects will represent our district at the provincial science exhibition next month.",
    category: "Academics",
    date: "September 1, 2025",
    author: "Science Department",
    image:
      "https://via.placeholder.com/400x250/7c3aed/ffffff?text=Science+Fair",
    featured: false,
    tags: ["science", "exhibition", "awards"],
  },
  {
    id: 4,
    title: "Parent-Teacher Meeting Schedule",
    excerpt:
      "Monthly parent-teacher meetings scheduled for September 15th. Please check the detailed schedule for your child's class.",
    content:
      "The monthly Parent-Teacher meeting for September 2025 has been scheduled for Saturday, September 15th.\n\nMeeting Schedule by Grade:\n\nMorning Session (8:00 AM - 12:00 PM):\n• Grades 1-3: 8:00 AM - 9:30 AM\n• Grades 4-5: 9:45 AM - 11:15 AM\n• Grade 6: 11:30 AM - 12:00 PM\n\nAfternoon Session (1:00 PM - 5:00 PM):\n• Grades 7-8: 1:00 PM - 2:30 PM\n• Grades 9-10: 2:45 PM - 4:15 PM\n• Advanced Level: 4:30 PM - 5:00 PM\n\nWhat to Expect:\n- Individual consultation with subject teachers\n- Review of recent exam results and assignments\n- Discussion of student behavior and participation\n- Guidance on home study methods\n\nParents can book specific time slots by calling the school office (011-234-5678).",
    category: "Announcements",
    date: "August 30, 2025",
    author: "Administration",
    image: "https://via.placeholder.com/400x250/7c3aed/ffffff?text=Meeting",
    featured: false,
    tags: ["parents", "meetings", "schedule"],
  },
  {
    id: 5,
    title: "Tamil Cultural Week Celebrations",
    excerpt:
      "Join us for a week-long celebration of Tamil culture featuring traditional performances, literature, and arts.",
    content:
      "KTMV's Tamil Cultural Week 2025 promises to be an enriching celebration of our heritage, featuring authentic performances, literature, and traditional arts from October 14-20, 2025.\n\nDaily Program Schedule:\n\nMonday - 'Literature Day'\n• Tamil poetry recitation competition\n• Short story writing contest\n• Book exhibition featuring classical Tamil literature\n\nTuesday - 'Music and Dance Day'\n• Bharatanatyam performances by students\n• Carnatic music concert\n• Folk dance competitions\n• Traditional instrument demonstrations\n\nWednesday - 'Art and Craft Day'\n• Kolam (rangoli) competition\n• Traditional painting workshops\n• Handicraft exhibition\n\nThursday - 'Drama and Theatre Day'\n• Tamil drama performances by Grade 9-11 students\n• Puppet show for younger students\n• Storytelling sessions featuring Tamil folklore\n\nFriday - 'Food and Heritage Day'\n• Traditional Tamil cuisine festival\n• Cooking demonstrations by parents\n• Cultural quiz competition\n\nSaturday - 'Grand Finale'\n• Cultural parade featuring all houses\n• Award ceremony for week-long competitions\n• Special performance by professional Tamil cultural troupe\n• Community feast with traditional foods",
    category: "Events",
    date: "August 28, 2025",
    author: "Cultural Committee",
    image:
      "https://via.placeholder.com/400x250/7c3aed/ffffff?text=Cultural+Week",
    featured: false,
    tags: ["culture", "tamil", "events"],
  },
];

const NewsClientComponent: React.FC = () => {
  // State declarations
  const [filteredArticles, setFilteredArticles] =
    useState<NewsArticle[]>(newsArticles);
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [showFilters, setShowFilters] = useState<boolean>(false);
  const [visibleCount, setVisibleCount] = useState<number>(6);
  const [email, setEmail] = useState<string>("");
  const [expandedArticles, setExpandedArticles] = useState<number[]>([]);

  // Helper function to check if article is expanded
  function isArticleExpanded(articleId: number): boolean {
    return expandedArticles.includes(articleId);
  }

  // Function to toggle article expansion
  function toggleArticleExpansion(articleId: number): void {
    setExpandedArticles((prev) => {
      if (prev.includes(articleId)) {
        return prev.filter((id) => id !== articleId);
      } else {
        return [...prev, articleId];
      }
    });
  }

  // Function to load more articles
  function handleLoadMore(): void {
    setVisibleCount((prev) => prev + 6);
  }

  // Newsletter submission function
  async function handleNewsletterSubmit(): Promise<void> {
    if (email) {
      try {
        const now = new Date();
        const currentDate = now.toISOString().split("T")[0];
        const currentTime = now.toTimeString().split(" ")[0];

        await fetch(
          "https://script.google.com/macros/s/AKfycbz5ivJb4yv9-8LNR_wNr5VZ7vxHB8zkBmlDJMcRoDKZYYH4_CMHyI24xx7w8GlYGCQv/exec",
          {
            method: "POST",
            mode: "no-cors",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              email: email,
              date: currentDate,
              time: currentTime,
              source: "KTMV News Page",
            }),
          },
        );

        alert("Thank you for subscribing to KTMV newsletter!");
        setEmail("");
      } catch (error) {
        alert("Subscription failed. Please try again later.");
        console.error("Newsletter subscription error:", error);
      }
    } else {
      alert("Please enter a valid email address.");
    }
  }

  // Filter articles based on category and search
  useEffect(() => {
    let filtered = newsArticles;

    if (selectedCategory !== "all") {
      filtered = filtered.filter(
        (article) =>
          article.category.toLowerCase() === selectedCategory.toLowerCase(),
      );
    }

    if (searchTerm) {
      filtered = filtered.filter(
        (article) =>
          article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          article.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
          article.tags.some((tag) =>
            tag.toLowerCase().includes(searchTerm.toLowerCase()),
          ),
      );
    }

    setFilteredArticles(filtered);
  }, [selectedCategory, searchTerm]);

  // Category data
  const categories = [
    { id: "all", name: "All News", count: newsArticles.length },
    {
      id: "academics",
      name: "Academics",
      count: newsArticles.filter((a) => a.category === "Academics").length,
    },
    {
      id: "sports",
      name: "Sports",
      count: newsArticles.filter((a) => a.category === "Sports").length,
    },
    {
      id: "events",
      name: "Events",
      count: newsArticles.filter((a) => a.category === "Events").length,
    },
    {
      id: "announcements",
      name: "Announcements",
      count: newsArticles.filter((a) => a.category === "Announcements").length,
    },
  ];

  const featuredArticles = filteredArticles.filter(
    (article) => article.featured,
  );
  const regularArticles = filteredArticles.filter(
    (article) => !article.featured,
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <header className="bg-gradient-to-br from-purple-700 via-purple-800 to-purple-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-extrabold tracking-tight mb-4">
            News & Announcements
          </h1>
          <p className="text-xl text-purple-200 max-w-2xl mx-auto">
            Stay informed with the latest updates, achievements, and events from
            Kandenuwara TMV.
          </p>
        </div>
      </header>

      {/* Search and Filter Section */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search news..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
            </div>

            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <Filter className="w-4 h-4" />
              Filters
            </button>
          </div>

          {showFilters && (
            <div className="mt-4 flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                    selectedCategory === category.id
                      ? "bg-purple-600 text-white"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                >
                  {category.name} ({category.count})
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Featured News */}
        {featuredArticles.length > 0 && (
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Featured News
            </h2>
            <div className="grid md:grid-cols-2 gap-8">
              {featuredArticles.slice(0, 2).map((article) => (
                <div
                  key={article.id}
                  className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow"
                >
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-48 object-cover"
                  />
                  <div className="p-6">
                    <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
                      <span className="bg-purple-100 text-purple-600 px-2 py-1 rounded-full text-xs font-medium">
                        {article.category}
                      </span>
                      <div className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        {article.date}
                      </div>
                      <div className="flex items-center gap-1">
                        <User className="w-4 h-4" />
                        {article.author}
                      </div>
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3">
                      {article.title}
                    </h3>
                    <p className="text-gray-600 mb-4">{article.excerpt}</p>

                    {/* Expandable Content */}
                    {isArticleExpanded(article.id) && (
                      <div className="text-gray-700 mb-4 prose prose-sm max-w-none">
                        <div className="whitespace-pre-line">
                          {article.content}
                        </div>
                      </div>
                    )}

                    <div className="flex items-center justify-between">
                      <div className="flex flex-wrap gap-1">
                        {article.tags.slice(0, 2).map((tag) => (
                          <span
                            key={tag}
                            className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded"
                          >
                            #{tag}
                          </span>
                        ))}
                      </div>
                      <button
                        onClick={() => toggleArticleExpansion(article.id)}
                        className="text-purple-600 hover:text-purple-700 font-medium flex items-center gap-1 transition-colors cursor-pointer"
                      >
                        {isArticleExpanded(article.id)
                          ? "Show Less"
                          : "Read More"}
                        <ChevronRight
                          className={`w-4 h-4 transition-transform ${isArticleExpanded(article.id) ? "rotate-90" : ""}`}
                        />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Regular News Grid */}
        <section>
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Latest News</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {regularArticles.slice(0, visibleCount).map((article) => (
              <div
                key={article.id}
                className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow"
              >
                <img
                  src={article.image}
                  alt={article.title}
                  className="w-full h-40 object-cover"
                />
                <div className="p-5">
                  <div className="flex items-center gap-3 text-sm text-gray-500 mb-2">
                    <span className="bg-purple-100 text-purple-600 px-2 py-1 rounded-full text-xs font-medium">
                      {article.category}
                    </span>
                    <div className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {article.date}
                    </div>
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    {article.title}
                  </h3>
                  <p className="text-gray-600 text-sm mb-3">
                    {article.excerpt}
                  </p>

                  {/* Expandable Content */}
                  {isArticleExpanded(article.id) && (
                    <div className="text-gray-700 mb-3 prose prose-sm max-w-none">
                      <div className="whitespace-pre-line text-sm">
                        {article.content}
                      </div>
                    </div>
                  )}

                  <button
                    onClick={() => toggleArticleExpansion(article.id)}
                    className="text-purple-600 hover:text-purple-700 font-medium text-sm flex items-center gap-1 transition-colors"
                  >
                    {isArticleExpanded(article.id) ? "Show Less" : "Read More"}
                    <ChevronRight
                      className={`w-3 h-3 transition-transform ${isArticleExpanded(article.id) ? "rotate-90" : ""}`}
                    />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {visibleCount < regularArticles.length && (
            <div className="text-center mt-8">
              <button
                onClick={handleLoadMore}
                className="bg-purple-600 text-white px-8 py-3 rounded-lg hover:bg-purple-700 transition-colors font-medium"
              >
                Load More News
              </button>
            </div>
          )}
        </section>

        {/* Newsletter Subscription */}
        <section className="mt-16 bg-gradient-to-r from-purple-600 to-purple-800 rounded-2xl p-8 text-center text-white">
          <div className="max-w-2xl mx-auto">
            <Bell className="w-12 h-12 mx-auto mb-4 text-purple-200" />
            <h3 className="text-2xl font-bold mb-4">Stay Updated</h3>
            <p className="text-purple-100 mb-6">
              Subscribe to our newsletter to receive the latest news and
              announcements directly in your inbox.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 px-4 py-2 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-300"
              />
              <button
                onClick={handleNewsletterSubmit}
                className="bg-white text-purple-600 px-6 py-2 rounded-lg font-medium hover:bg-purple-50 transition-colors"
              >
                Subscribe
              </button>
            </div>
          </div>
        </section>

        {filteredArticles.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-400 mb-4">
              <Search className="w-16 h-16 mx-auto" />
            </div>
            <h3 className="text-xl font-semibold text-gray-600 mb-2">
              No news found
            </h3>
            <p className="text-gray-500">
              Try adjusting your search terms or filters to find what you're
              looking for.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default NewsClientComponent;
