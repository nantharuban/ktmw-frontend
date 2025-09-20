"use client";

import React, { useState } from "react";
import {
  Calendar,
  Clock,
  Users,
  Filter,
  Eye,
  Bell,
  BookOpen,
  Trophy,
  Music,
  Beaker,
  Award,
} from "lucide-react";

export default function UpcomingEvents() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [selectedMonth, setSelectedMonth] = useState<string>("September");

  const categories = [
    { id: "all", name: "All Events", icon: Calendar },
    { id: "academic", name: "Academic", icon: BookOpen },
    { id: "cultural", name: "Cultural", icon: Music },
    { id: "sports", name: "Sports", icon: Trophy },
    { id: "science", name: "Science", icon: Beaker },
  ];

  const events = [
    {
      id: 1,
      title: "Annual Science Exhibition",
      description:
        "Students will showcase innovative science projects and experiments with judging by an external panel of experts.",
      category: "science",
      date: "2025-09-15",
      time: "9:00 AM - 4:00 PM",
      location: "School Auditorium",
      participants: "Grades 6-12",
      organizer: "Science Department",
      priority: "High",
      registrationRequired: true,
      attendees: 150,
      image:
        "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='250' fill='%234F46E5'%3E%3Crect width='100%25' height='100%25'/%3E%3Ctext x='50%25' y='50%25' font-size='18' fill='white' text-anchor='middle' dy='.3em'%3EScience Exhibition%3C/text%3E%3C/svg%3E",
    },
    {
      id: 2,
      title: "Tamil Literature Competition",
      description:
        "Inter-house Tamil poetry and prose writing competition celebrating our rich linguistic heritage and cultural traditions.",
      category: "cultural",
      date: "2025-09-22",
      time: "10:00 AM - 12:00 PM",
      location: "Main Hall",
      participants: "All Grades",
      organizer: "Tamil Department",
      priority: "Medium",
      registrationRequired: true,
      attendees: 80,
      image:
        "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='250' fill='%237C3AED'%3E%3Crect width='100%25' height='100%25'/%3E%3Ctext x='50%25' y='50%25' font-size='18' fill='white' text-anchor='middle' dy='.3em'%3ETamil Literature%3C/text%3E%3C/svg%3E",
    },
    {
      id: 3,
      title: "Parent-Teacher Conference",
      description:
        "Quarterly academic progress discussion between parents and teachers to review student performance and development.",
      category: "academic",
      date: "2025-09-25",
      time: "2:00 PM - 6:00 PM",
      location: "Individual Classrooms",
      participants: "Parents & Teachers",
      organizer: "Administration",
      priority: "High",
      registrationRequired: true,
      attendees: 200,
      image:
        "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='250' fill='%2310B981'%3E%3Crect width='100%25' height='100%25'/%3E%3Ctext x='50%25' y='50%25' font-size='18' fill='white' text-anchor='middle' dy='.3em'%3EParent Conference%3C/text%3E%3C/svg%3E",
    },
    {
      id: 4,
      title: "Inter-School Football Championship",
      description:
        "Annual football tournament featuring 8 schools with finals and award ceremony. Come support our team!",
      category: "sports",
      date: "2025-10-02",
      time: "9:00 AM - 5:00 PM",
      location: "School Playground",
      participants: "School Team",
      organizer: "Sports Department",
      priority: "Medium",
      registrationRequired: false,
      attendees: 300,
      image:
        "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='250' fill='%23EF4444'%3E%3Crect width='100%25' height='100%25'/%3E%3Ctext x='50%25' y='50%25' font-size='18' fill='white' text-anchor='middle' dy='.3em'%3EFootball Championship%3C/text%3E%3C/svg%3E",
    },
    {
      id: 5,
      title: "Mathematics Olympiad Training",
      description:
        "Special training session for students participating in the district Mathematics Olympiad competition.",
      category: "academic",
      date: "2025-10-08",
      time: "3:30 PM - 5:00 PM",
      location: "Math Lab",
      participants: "Selected Students",
      organizer: "Mathematics Department",
      priority: "Medium",
      registrationRequired: true,
      attendees: 25,
      image:
        "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='250' fill='%23F59E0B'%3E%3Crect width='100%25' height='100%25'/%3E%3Ctext x='50%25' y='50%25' font-size='18' fill='white' text-anchor='middle' dy='.3em'%3EMath Olympiad%3C/text%3E%3C/svg%3E",
    },
    {
      id: 6,
      title: "Traditional Dance Performance",
      description:
        "Annual cultural night featuring traditional Tamil dance performances by students showcasing our cultural heritage.",
      category: "cultural",
      date: "2025-10-15",
      time: "6:00 PM - 8:00 PM",
      location: "School Auditorium",
      participants: "Cultural Group",
      organizer: "Cultural Committee",
      priority: "High",
      registrationRequired: false,
      attendees: 250,
      image:
        "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='250' fill='%23EC4899'%3E%3Crect width='100%25' height='100%25'/%3E%3Ctext x='50%25' y='50%25' font-size='18' fill='white' text-anchor='middle' dy='.3em'%3EDance Performance%3C/text%3E%3C/svg%3E",
    },
  ];

  const stats = [
    { label: "Upcoming Events", value: "24", icon: Calendar },
    { label: "This Month", value: "8", icon: Clock },
    { label: "Participants", value: "580", icon: Users },
    { label: "Departments", value: "12", icon: Award },
  ];

  const getCategoryColor = (category: string): string => {
    switch (category) {
      case "science":
        return "bg-blue-100 text-blue-600";
      case "cultural":
        return "bg-purple-100 text-purple-600";
      case "sports":
        return "bg-green-100 text-green-600";
      case "academic":
        return "bg-yellow-100 text-yellow-600";
      default:
        return "bg-gray-100 text-gray-600";
    }
  };

  const getPriorityColor = (priority: string): string => {
    switch (priority) {
      case "High":
        return "bg-red-100 text-red-600";
      case "Medium":
        return "bg-yellow-100 text-yellow-600";
      case "Low":
        return "bg-green-100 text-green-600";
      default:
        return "bg-gray-100 text-gray-600";
    }
  };

  const formatDate = (dateString: string): string => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric",
    });
  };

  const getDaysUntil = (dateString: string): string => {
    const today = new Date();
    const eventDate = new Date(dateString);
    const diffTime = eventDate.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 0) return "Today";
    if (diffDays === 1) return "Tomorrow";
    if (diffDays > 0) return `${diffDays} days`;
    return "Past";
  };

  const filteredEvents = events.filter((event) => {
    const categoryMatch =
      selectedCategory === "all" || event.category === selectedCategory;
    const eventMonth = new Date(event.date).toLocaleDateString("en-US", {
      month: "long",
    });
    const monthMatch = selectedMonth === "All" || eventMonth === selectedMonth;
    return categoryMatch && monthMatch;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-purple-700 via-purple-800 to-purple-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl font-extrabold tracking-tight mb-6">
              Upcoming Events
            </h1>
            <p className="text-xl text-purple-200 max-w-3xl mx-auto mb-12">
              Stay informed about upcoming school events, academic programs,
              cultural activities, and important dates at KTMV throughout the
              academic year.
            </p>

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

      {/* Filters */}
      <section className="py-8 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row gap-6 items-center justify-between">
            {/* Category Filter */}
            <div className="flex flex-wrap gap-3">
              {categories.map((category) => {
                const Icon = category.icon;
                return (
                  <button
                    key={category.id}
                    onClick={() => setSelectedCategory(category.id)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-full font-medium transition-colors cursor-pointer ${
                      selectedCategory === category.id
                        ? "bg-purple-600 text-white"
                        : "bg-gray-100 text-gray-700 hover:bg-purple-50"
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    {category.name}
                  </button>
                );
              })}
            </div>

            {/* Month Filter */}
            <div className="flex items-center gap-2">
              <Filter className="w-5 h-5 text-gray-600" />
              <select
                value={selectedMonth}
                onChange={(e) => setSelectedMonth(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              >
                <option value="All">All Months</option>
                <option value="September">September</option>
                <option value="October">October</option>
                <option value="November">November</option>
                <option value="December">December</option>
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Events Grid */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredEvents.map((event) => (
              <div
                key={event.id}
                className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow"
              >
                <img
                  src={event.image}
                  alt={event.title}
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${getCategoryColor(event.category)}`}
                    >
                      {event.category.charAt(0).toUpperCase() +
                        event.category.slice(1)}
                    </span>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${getPriorityColor(event.priority)}`}
                    >
                      {event.priority} Priority
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    {event.title}
                  </h3>
                  <p className="text-gray-600 mb-4 text-sm line-clamp-3">
                    {event.description}
                  </p>

                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-500">Date:</span>
                      <span className="font-medium text-gray-900">
                        {formatDate(event.date)}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">Time:</span>
                      <span className="font-medium text-gray-900">
                        {event.time}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">Location:</span>
                      <span className="font-medium text-gray-900">
                        {event.location}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">Organizer:</span>
                      <span className="font-medium text-gray-900">
                        {event.organizer}
                      </span>
                    </div>
                  </div>

                  <div className="mt-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-500">
                        Expected Attendees:
                      </span>
                      <span className="text-sm font-medium text-gray-900">
                        {event.attendees}
                      </span>
                    </div>
                    <div className="flex items-center justify-between mt-1">
                      <span className="text-sm text-gray-500">Countdown:</span>
                      <span className="text-sm font-bold text-purple-600">
                        {getDaysUntil(event.date)}
                      </span>
                    </div>
                  </div>

                  {event.registrationRequired && (
                    <div className="mt-4">
                      <span className="bg-orange-100 text-orange-600 px-2 py-1 rounded text-xs font-medium">
                        Registration Required
                      </span>
                    </div>
                  )}

                  <div className="mt-6 flex gap-2">
                    <button className="flex items-center gap-1 px-3 py-2 bg-purple-600 text-white text-xs rounded-lg hover:bg-purple-700 transition-colors cursor-pointer">
                      <Eye className="w-3 h-3" />
                      View Details
                    </button>
                    <button className="flex items-center gap-1 px-3 py-2 bg-gray-100 text-gray-700 text-xs rounded-lg hover:bg-gray-200 transition-colors cursor-pointer">
                      <Bell className="w-3 h-3" />
                      Remind Me
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Event Guidelines */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            Event Guidelines
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-purple-50 p-6 rounded-xl text-center">
              <Calendar className="w-10 h-10 text-purple-600 mx-auto mb-4" />
              <h3 className="text-lg font-bold text-gray-900 mb-2">
                Punctuality
              </h3>
              <p className="text-gray-600 text-sm">
                Please arrive on time for all scheduled events
              </p>
            </div>
            <div className="bg-blue-50 p-6 rounded-xl text-center">
              <Users className="w-10 h-10 text-blue-600 mx-auto mb-4" />
              <h3 className="text-lg font-bold text-gray-900 mb-2">
                Participation
              </h3>
              <p className="text-gray-600 text-sm">
                Active participation enhances learning experience
              </p>
            </div>
            <div className="bg-green-50 p-6 rounded-xl text-center">
              <Bell className="w-10 h-10 text-green-600 mx-auto mb-4" />
              <h3 className="text-lg font-bold text-gray-900 mb-2">
                Registration
              </h3>
              <p className="text-gray-600 text-sm">
                Register early for events requiring advance booking
              </p>
            </div>
            <div className="bg-yellow-50 p-6 rounded-xl text-center">
              <Award className="w-10 h-10 text-yellow-600 mx-auto mb-4" />
              <h3 className="text-lg font-bold text-gray-900 mb-2">
                Recognition
              </h3>
              <p className="text-gray-600 text-sm">
                Outstanding participation will be acknowledged
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-purple-600 to-purple-800 rounded-2xl p-8 text-center text-white">
            <Calendar className="w-12 h-12 mx-auto mb-4 text-purple-200" />
            <h2 className="text-3xl font-bold mb-4">Never Miss an Event</h2>
            <p className="text-purple-100 mb-8 max-w-2xl mx-auto">
              Subscribe to our event notifications and calendar to stay updated
              with all upcoming activities, programs, and important dates at
              KTMV.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-purple-600 px-8 py-3 rounded-lg font-semibold hover:bg-purple-50 transition-colors cursor-pointer">
                Subscribe to Calendar
              </button>
              <button className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-purple-600 transition-colors cursor-pointer">
                Download Schedule
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
