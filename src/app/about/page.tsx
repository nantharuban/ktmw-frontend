"use client";

import React from "react";
import {
  Users,
  GraduationCap,
  MapPin,
  Calendar,
  BookOpen,
  Trophy,
  Target,
  Heart,
  Star,
} from "lucide-react";

export default function About() {
  const stats = [
    { label: "Years of Excellence", value: "60+", icon: Calendar },
    { label: "Students", value: "1,200+", icon: Users },
    { label: "Teachers", value: "85", icon: GraduationCap },
    { label: "Programs", value: "15+", icon: BookOpen },
  ];

  const achievements = [
    {
      year: "2024",
      title: "Best Tamil School Award",
      description:
        "Recognized by the Ministry of Education for outstanding Tamil language education",
    },
    {
      year: "2023",
      title: "Provincial Science Fair Champions",
      description:
        "Students won first place in provincial science exhibition for three consecutive years",
    },
    {
      year: "2022",
      title: "Digital Excellence Award",
      description:
        "Awarded for innovative use of technology in education and student engagement",
    },
    {
      year: "2021",
      title: "Community Service Recognition",
      description:
        "Honored for exceptional community outreach and social responsibility programs",
    },
  ];

  const facilities = [
    {
      name: "Modern Classrooms",
      description: "Air-conditioned classrooms with smart boards",
      icon: BookOpen,
    },
    {
      name: "Computer Laboratory",
      description: "30 modern workstations with high-speed internet",
      icon: GraduationCap,
    },
    {
      name: "Science Laboratories",
      description: "Well-equipped physics, chemistry, and biology labs",
      icon: Target,
    },
    {
      name: "Library",
      description: "Extensive collection of Tamil, Sinhala, and English books",
      icon: Heart,
    },
    {
      name: "Sports Complex",
      description: "Cricket ground, basketball court, and indoor games",
      icon: Trophy,
    },
    {
      name: "Cultural Hall",
      description: "Auditorium for performances and school events",
      icon: Star,
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-purple-700 via-purple-800 to-purple-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl font-extrabold tracking-tight mb-6">
              About KTMV
            </h1>
            <p className="text-xl text-purple-200 max-w-3xl mx-auto mb-8">
              Kandenuwara Tamil Maha Vidyalayam - Nurturing minds, preserving
              culture, building futures since 1965
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-12">
              {stats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <div key={index} className="text-center">
                    <Icon className="w-8 h-8 mx-auto mb-2 text-purple-200" />
                    <div className="text-3xl font-bold mb-1">{stat.value}</div>
                    <div className="text-purple-200 text-sm">{stat.label}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* School History */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
              Our Heritage
            </h2>
            <div className="prose prose-lg max-w-none">
              <p className="text-gray-600 leading-relaxed mb-6">
                Established in 1965, Kandenuwara Tamil Maha Vidyalayam has been
                a cornerstone of Tamil education in the Central Province of Sri
                Lanka. Founded with the vision of providing quality education
                while preserving Tamil cultural heritage, our school has grown
                from a small community institution to one of the most respected
                educational establishments in the region.
              </p>
              <p className="text-gray-600 leading-relaxed mb-6">
                Over the past six decades, KTMV has educated thousands of
                students, many of whom have gone on to become leaders in various
                fields including medicine, engineering, law, education, and
                public service. Our commitment to academic excellence, combined
                with strong cultural values, has made us a preferred choice for
                families seeking holistic education.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Today, we continue to evolve with modern educational practices
                while maintaining our core values of discipline, respect, and
                cultural pride. Our school serves as a bridge between tradition
                and innovation, preparing students for global opportunities
                while keeping them rooted in their heritage.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-16 bg-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            Vision & Mission
          </h2>
          <div className="grid md:grid-cols-2 gap-12">
            <div className="bg-white p-8 rounded-xl shadow-md">
              <div className="flex items-center mb-6">
                <Target className="w-8 h-8 text-purple-600 mr-3" />
                <h3 className="text-2xl font-bold text-gray-900">Our Vision</h3>
              </div>
              <p className="text-gray-600 leading-relaxed">
                To be the leading Tamil educational institution that nurtures
                academically excellent, culturally aware, and socially
                responsible global citizens who contribute meaningfully to
                society while preserving and promoting Tamil heritage and
                values.
              </p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-md">
              <div className="flex items-center mb-6">
                <Heart className="w-8 h-8 text-purple-600 mr-3" />
                <h3 className="text-2xl font-bold text-gray-900">
                  Our Mission
                </h3>
              </div>
              <p className="text-gray-600 leading-relaxed">
                To provide comprehensive, quality education through innovative
                teaching methods, state-of-the-art facilities, and dedicated
                faculty, while fostering Tamil language, literature, and
                cultural traditions in a multicultural environment that prepares
                students for future challenges.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Principal's Message */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            Principal's Message
          </h2>
          <div className="max-w-5xl mx-auto">
            <div className="bg-gray-50 rounded-xl p-8 md:p-12">
              <div className="flex flex-col md:flex-row items-center gap-8">
                <div className="flex-shrink-0">
                  <img
                    src="/images/staff/nanthan.jpg"
                    alt="Principal"
                    className="w-48 h-48 rounded-full object-cover border-4 border-purple-200"
                  />
                </div>
                <div className="flex-1">
                  <blockquote className="text-gray-700 text-lg leading-relaxed mb-6">
                    "Welcome to Kandenuwara Tamil Maha Vidyalayam, where
                    tradition meets innovation. For over six decades, we have
                    been committed to providing not just education, but a
                    transformative experience that shapes character, builds
                    confidence, and nurtures future leaders. Our dedicated team
                    of educators works tirelessly to ensure every student
                    receives personalized attention and opportunities to excel
                    in academics, sports, arts, and cultural activities. We
                    believe in holistic development that prepares our students
                    not just for examinations, but for life itself. As we move
                    forward, we remain committed to our founding principles
                    while embracing modern educational technologies and
                    methodologies. Together, we will continue to build a bright
                    future for our students and our community."
                  </blockquote>
                  <div className="border-l-4 border-purple-600 pl-4">
                    <p className="font-semibold text-gray-900">
                      Mr.J.Nantharuban
                    </p>
                    <p className="text-purple-600">Principal</p>
                    <p className="text-gray-600 text-sm">
                      B.IT, M.Sc,PGDEM 25+ years in education
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Achievements Timeline */}
      <section className="py-16 bg-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            Our Achievements
          </h2>
          <div className="max-w-4xl mx-auto">
            <div className="relative">
              {achievements.map((achievement, index) => (
                <div
                  key={index}
                  className="relative flex items-start mb-8 last:mb-0"
                >
                  <div className="flex-shrink-0 w-24 text-right mr-8">
                    <span className="inline-block bg-purple-600 text-white px-3 py-1 rounded-full text-sm font-bold">
                      {achievement.year}
                    </span>
                  </div>
                  <div className="flex-shrink-0 w-4 h-4 bg-purple-600 rounded-full mt-2 mr-6 relative z-10"></div>
                  <div className="flex-1 bg-white p-6 rounded-lg shadow-md">
                    <h3 className="text-lg font-bold text-gray-900 mb-2">
                      {achievement.title}
                    </h3>
                    <p className="text-gray-600">{achievement.description}</p>
                  </div>
                  {index < achievements.length - 1 && (
                    <div className="absolute left-[140px] top-6 w-0.5 h-16 bg-purple-200"></div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Facilities */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            Our Facilities
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {facilities.map((facility, index) => {
              const Icon = facility.icon;
              return (
                <div
                  key={index}
                  className="bg-gray-50 p-6 rounded-xl hover:shadow-md transition-shadow"
                >
                  <Icon className="w-10 h-10 text-purple-600 mb-4" />
                  <h3 className="text-lg font-bold text-gray-900 mb-2">
                    {facility.name}
                  </h3>
                  <p className="text-gray-600">{facility.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-16 bg-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            Our Core Values
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-purple-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <GraduationCap className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Academic Excellence
              </h3>
              <p className="text-gray-600">
                Striving for the highest standards in teaching and learning,
                ensuring every student reaches their full potential.
              </p>
            </div>
            <div className="text-center">
              <div className="bg-purple-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Cultural Heritage
              </h3>
              <p className="text-gray-600">
                Preserving and promoting Tamil language, literature, and
                traditions while embracing Sri Lankan diversity.
              </p>
            </div>
            <div className="text-center">
              <div className="bg-purple-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Character Building
              </h3>
              <p className="text-gray-600">
                Developing ethical, responsible, and compassionate individuals
                who contribute positively to society.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Info */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-purple-600 to-purple-800 rounded-2xl p-8 text-center text-white">
            <h2 className="text-3xl font-bold mb-6">Visit Our Campus</h2>
            <p className="text-purple-100 mb-8 max-w-2xl mx-auto">
              We welcome prospective students and parents to visit our campus
              and experience the KTMV difference firsthand. Schedule a tour
              today!
            </p>
            <div className="grid md:grid-cols-3 gap-8 mb-8">
              <div className="flex items-center justify-center">
                <MapPin className="w-6 h-6 mr-2" />
                <div className="text-left">
                  <div className="font-semibold">Address</div>
                  <div className="text-purple-200">
                    123 School Lane, Dambulla
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-center">
                <Users className="w-6 h-6 mr-2" />
                <div className="text-left">
                  <div className="font-semibold">Admissions</div>
                  <div className="text-purple-200">+94 11 234 5678</div>
                </div>
              </div>
              <div className="flex items-center justify-center">
                <Calendar className="w-6 h-6 mr-2" />
                <div className="text-left">
                  <div className="font-semibold">School Hours</div>
                  <div className="text-purple-200">7:30 AM - 2:30 PM</div>
                </div>
              </div>
            </div>
            <button className="bg-white text-purple-600 px-8 py-3 rounded-lg font-semibold hover:bg-purple-50 transition-colors cursor-pointer">
              Schedule a Visit
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
