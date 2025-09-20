// [slot:react-import-added]
"use client";
// [slot:component-start]
import React, { useState } from "react";
import {
  BookOpen,
  Users,
  GraduationCap,
  Calendar,
  Award,
  Target,
  Brain,
  Microscope,
  Calculator,
  Globe,
  Palette,
  Music,
  ChevronRight,
} from "lucide-react";
// [slot:component-start]
export default function Academics() {
  const [selectedGrade, setSelectedGrade] = useState<string>("primary");
// [slot:data:grade-categories]
  const gradeCategories = [
    {
      id: "primary",
      name: "Primary (Grades 1-5)",
      icon: BookOpen,
      ages: "5-10 years",
    },
    {
      id: "secondary",
      name: "Secondary (Grades 6-11)",
      icon: Users,
      ages: "11-16 years",
    },
    {
      id: "advanced",
      name: "Advanced Level (Grades 12-13)",
      icon: GraduationCap,
      ages: "17-18 years",
    },
  ];
 // [slot:data:academic-stats]
  const academicStats = [
    { label: "Students Enrolled", value: "1,200+", icon: Users },
    { label: "Qualified Teachers", value: "85", icon: GraduationCap },
    { label: "Subjects Offered", value: "25+", icon: BookOpen },
    { label: "University Admission Rate", value: "98%", icon: Award },
  ];
// [slot:data:subjects-by-grade]
  const subjects = {
    primary: [
      {
        name: "Tamil Language",
        description: "Native language development and literature",
        icon: BookOpen,
        hours: "6 hrs/week",
      },
      {
        name: "Sinhala Language",
        description: "National language proficiency",
        icon: Globe,
        hours: "4 hrs/week",
      },
      {
        name: "English Language",
        description: "International language skills",
        icon: Globe,
        hours: "5 hrs/week",
      },
      {
        name: "Mathematics",
        description: "Basic arithmetic and problem solving",
        icon: Calculator,
        hours: "5 hrs/week",
      },
      {
        name: "Science",
        description: "General science concepts and nature study",
        icon: Microscope,
        hours: "3 hrs/week",
      },
      {
        name: "Social Studies",
        description: "Geography, history, and civic education",
        icon: Globe,
        hours: "3 hrs/week",
      },
      {
        name: "Arts & Crafts",
        description: "Creative expression and manual skills",
        icon: Palette,
        hours: "2 hrs/week",
      },
      {
        name: "Physical Education",
        description: "Health, fitness, and sports activities",
        icon: Target,
        hours: "2 hrs/week",
      },
    ],
    secondary: [
      {
        name: "Tamil Language & Literature",
        description: "Advanced Tamil studies and classical literature",
        icon: BookOpen,
        hours: "4 hrs/week",
      },
      {
        name: "Sinhala Language",
        description: "Continued national language development",
        icon: Globe,
        hours: "3 hrs/week",
      },
      {
        name: "English Language",
        description: "Advanced communication and literature",
        icon: Globe,
        hours: "4 hrs/week",
      },
      {
        name: "Mathematics",
        description: "Algebra, geometry, and advanced concepts",
        icon: Calculator,
        hours: "5 hrs/week",
      },
      {
        name: "Science (Physics)",
        description: "Fundamental physics principles",
        icon: Microscope,
        hours: "3 hrs/week",
      },
      {
        name: "Science (Chemistry)",
        description: "Chemical reactions and laboratory work",
        icon: Brain,
        hours: "3 hrs/week",
      },
      {
        name: "Science (Biology)",
        description: "Life sciences and human biology",
        icon: Target,
        hours: "3 hrs/week",
      },
      {
        name: "History",
        description: "Sri Lankan and world history",
        icon: Globe,
        hours: "3 hrs/week",
      },
      {
        name: "Geography",
        description: "Physical and human geography",
        icon: Globe,
        hours: "3 hrs/week",
      },
      {
        name: "ICT",
        description: "Information and communication technology",
        icon: Brain,
        hours: "2 hrs/week",
      },
      {
        name: "Art",
        description: "Visual arts and creative design",
        icon: Palette,
        hours: "2 hrs/week",
      },
      {
        name: "Music",
        description: "Tamil classical and contemporary music",
        icon: Music,
        hours: "2 hrs/week",
      },
    ],
    advanced: [
      {
        name: "Tamil (A/L)",
        description: "Advanced Tamil literature and linguistics",
        icon: BookOpen,
        hours: "8 hrs/week",
      },
      {
        name: "Combined Mathematics",
        description: "Pure and applied mathematics",
        icon: Calculator,
        hours: "8 hrs/week",
      },
      {
        name: "Physics",
        description: "Advanced physics and practical work",
        icon: Microscope,
        hours: "8 hrs/week",
      },
      {
        name: "Chemistry",
        description: "Organic, inorganic, and physical chemistry",
        icon: Brain,
        hours: "8 hrs/week",
      },
      {
        name: "Biology",
        description: "Advanced life sciences",
        icon: Target,
        hours: "8 hrs/week",
      },
      {
        name: "Economics",
        description: "Micro and macroeconomics",
        icon: Globe,
        hours: "8 hrs/week",
      },
      {
        name: "Geography",
        description: "Physical and human geography",
        icon: Globe,
        hours: "8 hrs/week",
      },
      {
        name: "History",
        description: "Sri Lankan and world history",
        icon: Globe,
        hours: "8 hrs/week",
      },
      {
        name: "ICT",
        description: "Advanced computing and programming",
        icon: Brain,
        hours: "8 hrs/week",
      },
      {
        name: "General English",
        description: "Compulsory English for all streams",
        icon: Globe,
        hours: "3 hrs/week",
      },
      {
        name: "General Knowledge",
        description: "Current affairs and general studies",
        icon: BookOpen,
        hours: "2 hrs/week",
      },
    ],
  };
// [slot:data:advanced-streams]
  const streams = [
    {
      name: "Physical Science Stream",
      subjects: ["Combined Mathematics", "Physics", "Chemistry"],
      description:
        "Prepares students for engineering, medicine, and technology fields",
      careerPaths: ["Engineering", "Medicine", "Technology", "Research"],
    },
    {
      name: "Biological Science Stream",
      subjects: ["Biology", "Chemistry", "Physics"],
      description: "Focused on life sciences and health-related careers",
      careerPaths: ["Medicine", "Veterinary", "Pharmacy", "Biotechnology"],
    },
    {
      name: "Commerce Stream",
      subjects: ["Economics", "Geography", "History"],
      description: "Business, economics, and social science pathway",
      careerPaths: ["Business", "Economics", "Law", "Management"],
    },
    {
      name: "Arts Stream",
      subjects: ["Tamil", "Geography", "History"],
      description: "Liberal arts and humanities education",
      careerPaths: ["Teaching", "Literature", "Social Work", "Media"],
    },
  ];
// [slot:data:facilities]
  const facilities = [
    {
      name: "Science Laboratories",
      description:
        "Fully equipped physics, chemistry, and biology labs with modern equipment",
      icon: Microscope,
    },
    {
      name: "Computer Laboratory",
      description:
        "30 modern workstations with internet access and educational software",
      icon: Brain,
    },
    {
      name: "Library",
      description:
        "Extensive collection of books in Tamil, Sinhala, and English",
      icon: BookOpen,
    },
    {
      name: "Mathematics Lab",
      description:
        "Interactive mathematics learning with manipulatives and tools",
      icon: Calculator,
    },
    {
      name: "Language Labs",
      description: "Audio-visual facilities for language learning and practice",
      icon: Globe,
    },
    {
      name: "Art Studio",
      description: "Creative workspace for visual arts and craft activities",
      icon: Palette,
    },
  ];

  const currentSubjects =
    subjects[selectedGrade as keyof typeof subjects] || [];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-purple-700 via-purple-800 to-purple-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl font-extrabold tracking-tight mb-6">
              Academic Excellence
            </h1>
            <p className="text-xl text-purple-200 max-w-3xl mx-auto mb-12">
              Comprehensive education from Grade 1 to Advanced Level, preparing
              students for success in higher education and beyond while
              preserving Tamil heritage.
            </p>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {academicStats.map((stat, index) => {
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

      {/* Grade Categories */}
      <section className="py-8 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4">
            {gradeCategories.map((category) => {
              const Icon = category.icon;
              return (
                <button
                  key={category.id}
                  onClick={() => setSelectedGrade(category.id)}
                  className={`flex items-center gap-3 px-6 py-4 rounded-xl font-medium transition-colors ${
                    selectedGrade === category.id
                      ? "bg-purple-600 text-white"
                      : "bg-gray-100 text-gray-700 hover:bg-purple-50"
                  }`}
                >
                  <Icon className="w-6 h-6" />
                  <div className="text-left">
                    <div className="font-semibold">{category.name}</div>
                    <div className="text-sm opacity-75">{category.ages}</div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Subjects Grid */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            {gradeCategories.find((cat) => cat.id === selectedGrade)?.name}{" "}
            Curriculum
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {currentSubjects.map((subject, index) => {
              const Icon = subject.icon;
              return (
                <div
                  key={index}
                  className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <Icon className="w-8 h-8 text-purple-600" />
                    <h3 className="text-lg font-bold text-gray-900">
                      {subject.name}
                    </h3>
                  </div>
                  <p className="text-gray-600 mb-4">{subject.description}</p>
                  <div className="flex justify-between items-center">
                    <span className="text-purple-600 font-semibold text-sm">
                      {subject.hours}
                    </span>
                    <ChevronRight className="w-4 h-4 text-gray-400" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Advanced Level Streams */}
      {selectedGrade === "advanced" && (
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
              Advanced Level Streams
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {streams.map((stream, index) => (
                <div
                  key={index}
                  className="bg-purple-50 p-6 rounded-xl border-l-4 border-purple-600"
                >
                  <h3 className="text-lg font-bold text-gray-900 mb-3">
                    {stream.name}
                  </h3>
                  <p className="text-gray-600 text-sm mb-4">
                    {stream.description}
                  </p>
                  <div className="mb-4">
                    <h4 className="font-semibold text-gray-900 mb-2">
                      Core Subjects:
                    </h4>
                    <ul className="text-sm text-gray-600 space-y-1">
                      {stream.subjects.map((subject, idx) => (
                        <li key={idx}>• {subject}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">
                      Career Paths:
                    </h4>
                    <div className="flex flex-wrap gap-1">
                      {stream.careerPaths.map((career, idx) => (
                        <span
                          key={idx}
                          className="bg-purple-100 text-purple-600 px-2 py-1 rounded text-xs"
                        >
                          {career}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Academic Calendar */}
      <section className="py-16 bg-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            Academic Calendar 2025
          </h2>
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-white p-6 rounded-xl shadow-md">
                <div className="flex items-center gap-3 mb-4">
                  <Calendar className="w-6 h-6 text-purple-600" />
                  <h3 className="text-lg font-bold text-gray-900">Term 1</h3>
                </div>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Start Date:</span>
                    <span className="font-semibold">January 15, 2025</span>
                  </div>
                  <div className="flex justify-between">
                    <span>End Date:</span>
                    <span className="font-semibold">April 18, 2025</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Examinations:</span>
                    <span className="font-semibold">April 1-15</span>
                  </div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-md">
                <div className="flex items-center gap-3 mb-4">
                  <Calendar className="w-6 h-6 text-purple-600" />
                  <h3 className="text-lg font-bold text-gray-900">Term 2</h3>
                </div>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Start Date:</span>
                    <span className="font-semibold">May 6, 2025</span>
                  </div>
                  <div className="flex justify-between">
                    <span>End Date:</span>
                    <span className="font-semibold">August 15, 2025</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Examinations:</span>
                    <span className="font-semibold">August 1-12</span>
                  </div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-md">
                <div className="flex items-center gap-3 mb-4">
                  <Calendar className="w-6 h-6 text-purple-600" />
                  <h3 className="text-lg font-bold text-gray-900">Term 3</h3>
                </div>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Start Date:</span>
                    <span className="font-semibold">September 2, 2025</span>
                  </div>
                  <div className="flex justify-between">
                    <span>End Date:</span>
                    <span className="font-semibold">December 20, 2025</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Examinations:</span>
                    <span className="font-semibold">December 5-18</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Academic Facilities */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            Academic Facilities
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {facilities.map((facility, index) => {
              const Icon = facility.icon;
              return (
                <div key={index} className="text-center">
                  <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-8 h-8 text-purple-600" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-3">
                    {facility.name}
                  </h3>
                  <p className="text-gray-600">{facility.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-purple-600 to-purple-800 rounded-2xl p-8 text-center text-white">
            <GraduationCap className="w-12 h-12 mx-auto mb-4 text-purple-200" />
            <h2 className="text-3xl font-bold mb-4">
              Start Your Academic Journey
            </h2>
            <p className="text-purple-100 mb-8 max-w-2xl mx-auto">
              Join KTMV and experience comprehensive education that combines
              academic excellence with cultural heritage. Prepare for a bright
              future with our proven curriculum.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-purple-600 px-8 py-3 rounded-lg font-semibold hover:bg-purple-50 transition-colors cursor-pointer">
                Apply for Admission
              </button>
              <button className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-purple-600 transition-colors cursor-pointer">
                Download Syllabus
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
