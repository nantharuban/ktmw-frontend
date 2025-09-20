"use client";

import React, { useState, useEffect } from "react";
import {
  CheckCircle,
  Clock,
  Calendar,
  Users,
  Award,
  Eye,
  Download,
  User,
  Target,
  TrendingUp,
  BookOpen,
} from "lucide-react";
import Image from "next/image";
import projectsData from '@/data/pages/projects.json';

// Types for project data
interface ProjectManager {
  name: string;
  designation: string;
  photo: string;
  experience: string;
}

interface TeamMember {
  name: string;
  role: string;
  grade: string;
}

interface Project {
  id: number;
  title: string;
  introduction: string;
  status: 'completed' | 'ongoing' | 'upcoming';
  category: string;
  startDate?: string;
  endDate?: string;
  plannedStartDate?: string;
  expectedEndDate?: string;
  projectManager: ProjectManager;
  teamMembers?: TeamMember[];
  plannedTeamMembers?: TeamMember[];
  objectives: string[];
  achievements?: string[];
  currentProgress?: string[];
  expectedOutcomes?: string[];
  technologies: string[];
  budget?: string;
  estimatedBudget?: string;
  image: string;
  documentation: string;
  status_symbol: string;
}

interface ProjectData {
  projectStats: {
    completed: number;
    ongoing: number;
    upcoming: number;
    totalAwards: number;
  };
  projects: Project[];
}

export default function Projects() {
  const [projectData, setProjectData] = useState<ProjectData | null>(null);
  const [selectedStatus, setSelectedStatus] = useState<string>("all");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  // Load project data from imported JSON
  useEffect(() => {
    setProjectData(projectsData as ProjectData);
  }, []);

  const statusFilters = [
    { id: "all", name: "All Projects", icon: BookOpen },
    { id: "completed", name: "Completed", icon: CheckCircle },
    { id: "ongoing", name: "Ongoing", icon: Clock },
    { id: "upcoming", name: "Upcoming", icon: Calendar },
  ];

  const categories = [
    "all", "technology", "cultural", "research", "community", "environment", "education"
  ];

  const getStatusColor = (status: string): string => {
    switch (status) {
      case "completed":
        return "bg-green-100 text-green-600 border-green-200";
      case "ongoing":
        return "bg-blue-100 text-blue-600 border-blue-200";
      case "upcoming":
        return "bg-purple-100 text-purple-600 border-purple-200";
      default:
        return "bg-gray-100 text-gray-600 border-gray-200";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle className="w-4 h-4" />;
      case "ongoing":
        return <Clock className="w-4 h-4" />;
      case "upcoming":
        return <Calendar className="w-4 h-4" />;
      default:
        return null;
    }
  };

  const filteredProjects = projectData?.projects.filter((project) => {
    const statusMatch = selectedStatus === "all" || project.status === selectedStatus;
    const categoryMatch = selectedCategory === "all" || project.category === selectedCategory;
    return statusMatch && categoryMatch;
  }) || [];

  if (!projectData) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading projects...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-purple-700 via-purple-800 to-purple-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl font-extrabold tracking-tight mb-6">
              KTMV Projects
            </h1>
            <p className="text-xl text-purple-200 max-w-3xl mx-auto mb-12">
              Innovative projects led by experienced faculty and driven by passionate students,
              creating meaningful impact in education, technology, culture, and community development.
            </p>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="bg-green-500/20 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="w-8 h-8 text-green-300" />
                </div>
                <div className="text-3xl font-bold mb-1">{projectData.projectStats.completed}</div>
                <div className="text-purple-200 text-sm">Completed</div>
              </div>
              <div className="text-center">
                <div className="bg-blue-500/20 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <Clock className="w-8 h-8 text-blue-300" />
                </div>
                <div className="text-3xl font-bold mb-1">{projectData.projectStats.ongoing}</div>
                <div className="text-purple-200 text-sm">Ongoing</div>
              </div>
              <div className="text-center">
                <div className="bg-purple-500/20 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <Calendar className="w-8 h-8 text-purple-300" />
                </div>
                <div className="text-3xl font-bold mb-1">{projectData.projectStats.upcoming}</div>
                <div className="text-purple-200 text-sm">Upcoming</div>
              </div>
              <div className="text-center">
                <div className="bg-yellow-500/20 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <Award className="w-8 h-8 text-yellow-300" />
                </div>
                <div className="text-3xl font-bold mb-1">{projectData.projectStats.totalAwards}</div>
                <div className="text-purple-200 text-sm">Awards Won</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Filters */}
      <section className="py-8 bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-6 items-center justify-between">
            {/* Status Filter */}
            <div className="flex flex-wrap gap-3">
              {statusFilters.map((filter) => {
                const Icon = filter.icon;
                return (
                  <button
                    key={filter.id}
                    onClick={() => setSelectedStatus(filter.id)}
                    className={`flex items-center gap-2 px-6 py-3 rounded-full font-medium transition-all duration-200 ${
                      selectedStatus === filter.id
                        ? "bg-purple-600 text-white shadow-lg"
                        : "bg-gray-100 text-gray-700 hover:bg-purple-50 hover:text-purple-600"
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    {filter.name}
                  </button>
                );
              })}
            </div>

            {/* Category Filter */}
            <div className="flex items-center gap-2">
              <label className="text-gray-600 font-medium">Category:</label>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              >
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category.charAt(0).toUpperCase() + category.slice(1)}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-8">
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300"
              >
                {/* Project Image */}
                <div className="relative h-48">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="text-2xl">{project.status_symbol}</span>
                  </div>
                  <div className="absolute top-4 right-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(project.status)}`}>
                      {getStatusIcon(project.status)}
                      <span className="ml-1">{project.status.charAt(0).toUpperCase() + project.status.slice(1)}</span>
                    </span>
                  </div>
                </div>

                <div className="p-6">
                  {/* Project Title */}
                  <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2">
                    {project.title}
                  </h3>

                  {/* Project Introduction */}
                  <p className="text-gray-600 mb-4 text-sm line-clamp-3">
                    {project.introduction}
                  </p>

                  {/* Project Manager */}
                  <div className="flex items-center mb-4 p-3 bg-gray-50 rounded-lg">
                    <div className="w-12 h-12 rounded-full overflow-hidden mr-3">
                      <Image
                        src={project.projectManager.photo}
                        alt={project.projectManager.name}
                        width={48}
                        height={48}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-sm font-semibold text-gray-900">
                        {project.projectManager.name}
                      </h4>
                      <p className="text-xs text-gray-600">{project.projectManager.designation}</p>
                      <p className="text-xs text-purple-600">{project.projectManager.experience}</p>
                    </div>
                  </div>

                  {/* Project Details */}
                  <div className="space-y-2 text-sm mb-4">
                    {project.status === 'completed' && (
                      <div className="flex justify-between">
                        <span className="text-gray-500">Duration:</span>
                        <span className="font-medium text-gray-900">
                          {project.startDate} to {project.endDate}
                        </span>
                      </div>
                    )}
                    {project.status === 'ongoing' && (
                      <div className="flex justify-between">
                        <span className="text-gray-500">Expected End:</span>
                        <span className="font-medium text-gray-900">
                          {project.expectedEndDate}
                        </span>
                      </div>
                    )}
                    {project.status === 'upcoming' && (
                      <div className="flex justify-between">
                        <span className="text-gray-500">Planned Start:</span>
                        <span className="font-medium text-gray-900">
                          {project.plannedStartDate}
                        </span>
                      </div>
                    )}
                    <div className="flex justify-between">
                      <span className="text-gray-500">Team Size:</span>
                      <span className="font-medium text-gray-900">
                        {project.teamMembers?.length || project.plannedTeamMembers?.length || 0} members
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">Budget:</span>
                      <span className="font-medium text-gray-900">
                        {project.budget || project.estimatedBudget}
                      </span>
                    </div>
                  </div>

                  {/* Technologies */}
                  <div className="mb-4">
                    <h5 className="text-xs font-semibold text-gray-700 mb-2">Technologies:</h5>
                    <div className="flex flex-wrap gap-1">
                      {project.technologies.slice(0, 3).map((tech, index) => (
                        <span
                          key={index}
                          className="bg-purple-100 text-purple-600 px-2 py-1 rounded text-xs"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.technologies.length > 3 && (
                        <span className="bg-gray-100 text-gray-600 px-2 py-1 rounded text-xs">
                          +{project.technologies.length - 3} more
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Achievements or Progress */}
                  {project.achievements && project.achievements.length > 0 && (
                    <div className="mb-4">
                      <h5 className="text-xs font-semibold text-green-700 mb-2">Key Achievements:</h5>
                      <ul className="text-xs text-gray-600 space-y-1">
                        {project.achievements.slice(0, 2).map((achievement, index) => (
                          <li key={index} className="flex items-start">
                            <CheckCircle className="w-3 h-3 text-green-500 mr-1 mt-0.5 flex-shrink-0" />
                            {achievement}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {project.currentProgress && project.currentProgress.length > 0 && (
                    <div className="mb-4">
                      <h5 className="text-xs font-semibold text-blue-700 mb-2">Current Progress:</h5>
                      <ul className="text-xs text-gray-600 space-y-1">
                        {project.currentProgress.slice(0, 2).map((progress, index) => (
                          <li key={index} className="flex items-start">
                            <TrendingUp className="w-3 h-3 text-blue-500 mr-1 mt-0.5 flex-shrink-0" />
                            {progress}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Action Buttons */}
                  <div className="flex gap-2 pt-2">
                    <button className="flex items-center gap-1 px-4 py-2 bg-purple-600 text-white text-xs rounded-lg hover:bg-purple-700 transition-colors flex-1">
                      <Eye className="w-3 h-3" />
                      View Details
                    </button>
                    <button className="flex items-center gap-1 px-4 py-2 bg-gray-100 text-gray-700 text-xs rounded-lg hover:bg-gray-200 transition-colors">
                      <Download className="w-3 h-3" />
                      Docs
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredProjects.length === 0 && (
            <div className="text-center py-12">
              <div className="w-24 h-24 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-6">
                <BookOpen className="w-12 h-12 text-gray-400" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">No Projects Found</h3>
              <p className="text-gray-600">
                No projects match your current filters. Try adjusting your search criteria.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}