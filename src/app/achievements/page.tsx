"use client";

import React, { useState } from "react";
import { Trophy, Medal, Star, Award, GraduationCap } from "lucide-react";

export default function Achievements() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const categories = [
    { id: "all", name: "All Achievements", icon: Trophy },
    { id: "academic", name: "Academic", icon: GraduationCap },
    { id: "sports", name: "Sports", icon: Medal },
    { id: "cultural", name: "Cultural", icon: Star },
    { id: "awards", name: "Awards", icon: Award },
  ];

  const achievements = [
    {
      id: 1,
      category: "academic",
      year: "2024",
      title: "Provincial Science Exhibition Champions",
      description:
        "Grade 10 students secured 1st, 2nd, and 3rd positions in the Provincial Science Exhibition with innovative projects on renewable energy and AI applications.",
      image:
        "https://via.placeholder.com/400x250/7c3aed/ffffff?text=Science+Fair",
      level: "Provincial",
      participants: "15 students",
      recognition: "Gold Medal",
    },
    {
      id: 2,
      category: "sports",
      year: "2024",
      title: "Inter-School Cricket Championship",
      description:
        "KTMV Under-19 cricket team won the District Inter-School Cricket Championship for the third consecutive year, maintaining an unbeaten record.",
      image:
        "https://via.placeholder.com/400x250/7c3aed/ffffff?text=Cricket+Champions",
      level: "District",
      participants: "Cricket Team (22 players)",
      recognition: "Championship Trophy",
    },
    {
      id: 3,
      category: "cultural",
      year: "2024",
      title: "Tamil Drama Festival Winners",
      description:
        "School drama troupe won Best Performance and Best Direction awards at the National Tamil Drama Festival with their production of 'Ponniyin Selvan'.",
      image:
        "https://via.placeholder.com/400x250/7c3aed/ffffff?text=Drama+Festival",
      level: "National",
      participants: "25 students",
      recognition: "Best Performance Award",
    },
    {
      id: 4,
      category: "awards",
      year: "2024",
      title: "Best Tamil School Award",
      description:
        "Ministry of Education recognized KTMV as the Best Tamil Medium School in Central Province for excellence in education and cultural preservation.",
      image:
        "https://via.placeholder.com/400x250/7c3aed/ffffff?text=School+Award",
      level: "Provincial",
      participants: "Entire School",
      recognition: "Excellence Award",
    },
    {
      id: 5,
      category: "academic",
      year: "2023",
      title: "Advanced Level Results Excellence",
      description:
        "Achieved 98% pass rate in A/L examinations with 45 students qualifying for state universities, including 12 students for engineering and 8 for medicine.",
      image:
        "https://via.placeholder.com/400x250/7c3aed/ffffff?text=AL+Results",
      level: "National",
      participants: "Grade 13 Students",
      recognition: "University Qualifications",
    },
    {
      id: 6,
      category: "sports",
      year: "2023",
      title: "Athletics Meet Champions",
      description:
        "KTMV students broke 6 district records in the Annual Athletics Meet, with outstanding performances in track and field events.",
      image: "https://via.placeholder.com/400x250/7c3aed/ffffff?text=Athletics",
      level: "District",
      participants: "Athletics Team (35 students)",
      recognition: "6 District Records",
    },
    {
      id: 7,
      category: "cultural",
      year: "2023",
      title: "Traditional Music Competition",
      description:
        "School's traditional music ensemble won first place in the All-Island Tamil Cultural Festival, showcasing authentic Tamil classical music.",
      image:
        "https://via.placeholder.com/400x250/7c3aed/ffffff?text=Music+Competition",
      level: "National",
      participants: "Music Ensemble (18 students)",
      recognition: "First Place",
    },
    {
      id: 8,
      category: "academic",
      year: "2023",
      title: "Mathematics Olympiad Success",
      description:
        "Three students qualified for the International Mathematics Olympiad, with Priya Sharma winning bronze medal representing Sri Lanka.",
      image:
        "https://via.placeholder.com/400x250/7c3aed/ffffff?text=Math+Olympiad",
      level: "International",
      participants: "3 students",
      recognition: "Bronze Medal (International)",
    },
  ];

  const stats = [
    {
      label: "Total Achievements",
      value: "156+",
      icon: Trophy,
      color: "text-yellow-600",
    },
    {
      label: "National Awards",
      value: "23",
      icon: Award,
      color: "text-purple-600",
    },
    {
      label: "University Qualifications",
      value: "245",
      icon: GraduationCap,
      color: "text-blue-600",
    },
    {
      label: "Sports Championships",
      value: "18",
      icon: Medal,
      color: "text-green-600",
    },
  ];

  const recentHighlights = [
    {
      achievement: "Provincial Science Champions",
      year: "2024",
      impact: "15 students advanced to national level",
    },
    {
      achievement: "Cricket Championship Hat-trick",
      year: "2024",
      impact: "Third consecutive district title",
    },
    {
      achievement: "Best Tamil School Award",
      year: "2024",
      impact: "Recognized by Ministry of Education",
    },
    {
      achievement: "98% A/L Pass Rate",
      year: "2023",
      impact: "45 students to state universities",
    },
  ];

  const filteredAchievements =
    selectedCategory === "all"
      ? achievements
      : achievements.filter(
          (achievement) => achievement.category === selectedCategory,
        );

  const getCategoryColor = (category: string) => {
    const colors: { [key: string]: string } = {
      academic: "bg-blue-100 text-blue-600",
      sports: "bg-green-100 text-green-600",
      cultural: "bg-purple-100 text-purple-600",
      awards: "bg-yellow-100 text-yellow-600",
    };
    return colors[category] || "bg-gray-100 text-gray-600";
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-purple-700 via-purple-800 to-purple-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl font-extrabold tracking-tight mb-6">
              Our Achievements
            </h1>
            <p className="text-xl text-purple-200 max-w-3xl mx-auto mb-12">
              Celebrating excellence in academics, sports, culture, and
              community service. Our students and school continue to set new
              standards of achievement.
            </p>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <div key={index} className="text-center">
                    <div className="bg-white/10 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                      <Icon className="w-8 h-8 text-purple-200" />
                    </div>
                    <div className="text-3xl font-bold mb-1">{stat.value}</div>
                    <div className="text-purple-200 text-sm">{stat.label}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Recent Highlights */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            Recent Highlights
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {recentHighlights.map((highlight, index) => (
              <div
                key={index}
                className="bg-purple-50 p-6 rounded-xl border-l-4 border-purple-600"
              >
                <div className="text-purple-600 text-sm font-semibold mb-2">
                  {highlight.year}
                </div>
                <h3 className="font-bold text-gray-900 mb-2">
                  {highlight.achievement}
                </h3>
                <p className="text-gray-600 text-sm">{highlight.impact}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-8 bg-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => {
              const Icon = category.icon;
              return (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`flex items-center gap-2 px-6 py-3 rounded-full font-medium transition-colors ${
                    selectedCategory === category.id
                      ? "bg-purple-600 text-white"
                      : "bg-white text-gray-700 hover:bg-purple-50"
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  {category.name}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Achievements Grid */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredAchievements.map((achievement) => (
              <div
                key={achievement.id}
                className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow"
              >
                <img
                  src={achievement.image}
                  alt={achievement.title}
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${getCategoryColor(achievement.category)}`}
                    >
                      {achievement.category.charAt(0).toUpperCase() +
                        achievement.category.slice(1)}
                    </span>
                    <span className="text-purple-600 font-bold text-sm">
                      {achievement.year}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    {achievement.title}
                  </h3>
                  <p className="text-gray-600 mb-4 line-clamp-3">
                    {achievement.description}
                  </p>

                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-500">Level:</span>
                      <span className="font-medium text-gray-900">
                        {achievement.level}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">Participants:</span>
                      <span className="font-medium text-gray-900">
                        {achievement.participants}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">Recognition:</span>
                      <span className="font-medium text-purple-600">
                        {achievement.recognition}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Achievement Timeline */}
      <section className="py-16 bg-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            Achievement Timeline
          </h2>
          <div className="max-w-4xl mx-auto">
            <div className="relative">
              {achievements.slice(0, 6).map((achievement, index) => (
                <div
                  key={achievement.id}
                  className="relative flex items-start mb-8 last:mb-0"
                >
                  <div className="flex-shrink-0 w-20 text-right mr-8">
                    <span className="inline-block bg-purple-600 text-white px-2 py-1 rounded-full text-sm font-bold">
                      {achievement.year}
                    </span>
                  </div>
                  <div className="flex-shrink-0 w-4 h-4 bg-purple-600 rounded-full mt-2 mr-6 relative z-10"></div>
                  <div className="flex-1 bg-white p-6 rounded-lg shadow-md">
                    <div className="flex items-center gap-2 mb-2">
                      <span
                        className={`px-2 py-1 rounded-full text-xs font-medium ${getCategoryColor(achievement.category)}`}
                      >
                        {achievement.category.charAt(0).toUpperCase() +
                          achievement.category.slice(1)}
                      </span>
                      <span className="text-purple-600 text-sm font-semibold">
                        {achievement.level}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">
                      {achievement.title}
                    </h3>
                    <p className="text-gray-600 mb-2">
                      {achievement.description}
                    </p>
                    <div className="text-sm text-purple-600 font-semibold">
                      {achievement.recognition}
                    </div>
                  </div>
                  {index < 5 && (
                    <div className="absolute left-[112px] top-6 w-0.5 h-16 bg-purple-200"></div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-purple-600 to-purple-800 rounded-2xl p-8 text-center text-white">
            <Trophy className="w-12 h-12 mx-auto mb-4 text-purple-200" />
            <h2 className="text-3xl font-bold mb-4">
              Join Our Legacy of Excellence
            </h2>
            <p className="text-purple-100 mb-8 max-w-2xl mx-auto">
              Be part of KTMV's continuing tradition of academic, cultural, and
              sporting excellence. Our achievements are built by dedicated
              students, supportive families, and committed educators.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-purple-600 px-8 py-3 rounded-lg font-semibold hover:bg-purple-50 transition-colors cursor-pointer">
                Apply for Admission
              </button>
              <button className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-purple-600 transition-colors cursor-pointer">
                View Academic Programs
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
