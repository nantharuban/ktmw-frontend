"use client";

import React, { useState, useEffect } from "react";
import {
  FileCheck,
  CheckCircle,
  Eye,
  FileText,
  Star,
  ChevronLeft,
  ChevronRight,
  Users,
  User,
  GraduationCap,
  Mail,
  Phone,
  Calendar,
  DollarSign,
  Target,
  Award,
} from "lucide-react";
import Image from "next/image";
import projectManagementData from '@/data/pages/project-management.json';

// Type definitions
interface ProjectManager {
  name: string;
  designation: string;
  photo: string;
  experience: string;
  email: string;
  phone: string;
}

interface WorkflowStep {
  id: number;
  title: string;
  description: string;
  icon: string;
  status: string;
  [key: string]: any;
}

interface Member {
  name: string;
  designation?: string;
  photo: string;
  experience?: string;
  email?: string;
  phone?: string;
  role?: string;
  class?: string;
  year?: string;
  studentId?: string;
  skills?: string[];
}

interface Project {
  id: number;
  title: string;
  description: string;
  type: "group" | "individual";
  status: string;
  leader: Member;
  members: Member[];
  incharge?: Member;
  [key: string]: any;
}

interface ProjectData {
  projectManager: ProjectManager;
  workflowSteps: WorkflowStep[];
  teacherProjects: Project[];
  studentProjects: Project[];
  projectStatistics: any;
}

export default function ProjectManagementPage() {
  const [projectData, setProjectData] = useState<ProjectData | null>(null);
  const [currentTeacherIndex, setCurrentTeacherIndex] = useState(0);
  const [currentStudentIndex, setCurrentStudentIndex] = useState(0);
  const [activeTab, setActiveTab] = useState<"teacher" | "student">("teacher");

  // Load project management data from imported JSON
  useEffect(() => {
    setProjectData(projectManagementData as ProjectData);
  }, []);

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case "FileCheck": return FileCheck;
      case "CheckCircle": return CheckCircle;
      case "Eye": return Eye;
      case "FileText": return FileText;
      case "Star": return Star;
      default: return FileCheck;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed": return "bg-green-100 text-green-700 border-green-200";
      case "ongoing": return "bg-blue-100 text-blue-700 border-blue-200";
      case "upcoming": return "bg-purple-100 text-purple-700 border-purple-200";
      default: return "bg-gray-100 text-gray-700 border-gray-200";
    }
  };

  const nextProject = (type: "teacher" | "student") => {
    if (type === "teacher" && projectData) {
      setCurrentTeacherIndex((prev) => (prev + 1) % projectData.teacherProjects.length);
    } else if (type === "student" && projectData) {
      setCurrentStudentIndex((prev) => (prev + 1) % projectData.studentProjects.length);
    }
  };

  const prevProject = (type: "teacher" | "student") => {
    if (type === "teacher" && projectData) {
      setCurrentTeacherIndex((prev) => (prev - 1 + projectData.teacherProjects.length) % projectData.teacherProjects.length);
    } else if (type === "student" && projectData) {
      setCurrentStudentIndex((prev) => (prev - 1 + projectData.studentProjects.length) % projectData.studentProjects.length);
    }
  };

  if (!projectData) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading project management data...</p>
        </div>
      </div>
    );
  }

  const currentTeacherProject = projectData.teacherProjects[currentTeacherIndex];
  const currentStudentProject = projectData.studentProjects[currentStudentIndex];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h1 className="text-4xl font-bold text-purple-600 mb-2">
            Project Management and Evaluation
          </h1>
          <p className="text-gray-600 text-lg">Academic Navigator Project</p>
          
          {/* Project Manager Profile */}
          <div className="flex items-center mt-6 p-4 bg-green-50 rounded-xl">
            <div className="w-16 h-16 rounded-full overflow-hidden mr-4">
              <Image
                src={projectData.projectManager.photo}
                alt={projectData.projectManager.name}
                width={64}
                height={64}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex-1">
              <h3 className="text-xl font-bold text-purple-600">{projectData.projectManager.name}</h3>
              <p className="text-gray-600">{projectData.projectManager.designation}</p>
              <p className="text-sm text-gray-500">{projectData.projectManager.experience}</p>
            </div>
            <div className="text-right text-sm text-gray-600">
              <div className="flex items-center mb-1">
                <Mail className="w-4 h-4 mr-1" />
                {projectData.projectManager.email}
              </div>
              <div className="flex items-center">
                <Phone className="w-4 h-4 mr-1" />
                {projectData.projectManager.phone}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Workflow Steps */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-8">Project Management Workflow</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {projectData.workflowSteps.map((step, index) => {
            const IconComponent = getIcon(step.icon);
            return (
              <div key={step.id} className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-purple-600 rounded-full flex items-center justify-center mr-4">
                    <span className="text-white font-bold">{step.id}</span>
                  </div>
                  <IconComponent className="w-6 h-6 text-purple-600" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{step.title}</h3>
                <p className="text-gray-600 text-sm mb-4">{step.description}</p>
                
                {/* Step Statistics */}
                <div className="text-xs text-gray-500">
                  {step.completedProjects && (
                    <div>Completed: {step.completedProjects}</div>
                  )}
                  {step.pendingProjects && (
                    <div>Pending: {step.pendingProjects}</div>
                  )}
                  {step.activeProjects && (
                    <div>Active: {step.activeProjects}</div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Project Sections Tabs */}
        <div className="mb-8">
          <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg w-fit">
            <button
              onClick={() => setActiveTab("teacher")}
              className={`px-6 py-2 rounded-md font-medium transition-colors ${
                activeTab === "teacher"
                  ? "bg-white text-purple-600 shadow-sm"
                  : "text-gray-600 hover:text-purple-600"
              }`}
            >
              <Users className="w-4 h-4 inline mr-2" />
              Teacher Projects
            </button>
            <button
              onClick={() => setActiveTab("student")}
              className={`px-6 py-2 rounded-md font-medium transition-colors ${
                activeTab === "student"
                  ? "bg-white text-purple-600 shadow-sm"
                  : "text-gray-600 hover:text-purple-600"
              }`}
            >
              <GraduationCap className="w-4 h-4 inline mr-2" />
              Student Projects
            </button>
          </div>
        </div>

        {/* Teacher Projects Section */}
        {activeTab === "teacher" && currentTeacherProject && (
          <div className="bg-white rounded-xl shadow-sm p-8 mb-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Teacher Projects</h2>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => prevProject("teacher")}
                  className="p-2 rounded-lg bg-purple-100 hover:bg-purple-200 transition-colors"
                  disabled={projectData.teacherProjects.length <= 1}
                >
                  <ChevronLeft className="w-5 h-5 text-purple-600" />
                </button>
                <span className="text-sm text-gray-600">
                  {currentTeacherIndex + 1} of {projectData.teacherProjects.length}
                </span>
                <button
                  onClick={() => nextProject("teacher")}
                  className="p-2 rounded-lg bg-purple-100 hover:bg-purple-200 transition-colors"
                  disabled={projectData.teacherProjects.length <= 1}
                >
                  <ChevronRight className="w-5 h-5 text-purple-600" />
                </button>
              </div>
            </div>

            {/* Project Header */}
            <div className="mb-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bold text-gray-900">{currentTeacherProject.title}</h3>
                <span className={`px-3 py-1 rounded-full text-sm font-medium border ${getStatusColor(currentTeacherProject.status)}`}>
                  {currentTeacherProject.status.charAt(0).toUpperCase() + currentTeacherProject.status.slice(1)}
                </span>
              </div>
              <p className="text-gray-600 mb-4">{currentTeacherProject.description}</p>
              
              {/* Project Type Badge */}
              <div className="flex items-center gap-4 text-sm">
                <span className={`px-3 py-1 rounded-full ${
                  currentTeacherProject.type === "group" 
                    ? "bg-blue-100 text-blue-700" 
                    : "bg-green-100 text-green-700"
                }`}>
                  {currentTeacherProject.type === "group" ? (
                    <><Users className="w-4 h-4 inline mr-1" />Group Project</>
                  ) : (
                    <><User className="w-4 h-4 inline mr-1" />Individual Project</>
                  )}
                </span>
                {currentTeacherProject.budget && (
                  <span className="text-gray-600">
                    <DollarSign className="w-4 h-4 inline mr-1" />
                    Budget: {currentTeacherProject.budget}
                  </span>
                )}
                {currentTeacherProject.startDate && (
                  <span className="text-gray-600">
                    <Calendar className="w-4 h-4 inline mr-1" />
                    Start: {currentTeacherProject.startDate}
                  </span>
                )}
              </div>
            </div>

            {/* Project Leader */}
            <div className="mb-6">
              <h4 className="text-lg font-semibold text-gray-900 mb-3">Project Leader</h4>
              <div className="flex items-center p-4 bg-purple-50 rounded-lg">
                <div className="w-16 h-16 rounded-full overflow-hidden mr-4">
                  <Image
                    src={currentTeacherProject.leader.photo}
                    alt={currentTeacherProject.leader.name}
                    width={64}
                    height={64}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1">
                  <h5 className="font-bold text-gray-900">{currentTeacherProject.leader.name}</h5>
                  <p className="text-gray-600">{currentTeacherProject.leader.designation}</p>
                  <p className="text-sm text-purple-600">{currentTeacherProject.leader.experience}</p>
                </div>
                <div className="text-right text-sm text-gray-600">
                  {currentTeacherProject.leader.email && (
                    <div className="flex items-center mb-1">
                      <Mail className="w-4 h-4 mr-1" />
                      {currentTeacherProject.leader.email}
                    </div>
                  )}
                  {currentTeacherProject.leader.phone && (
                    <div className="flex items-center">
                      <Phone className="w-4 h-4 mr-1" />
                      {currentTeacherProject.leader.phone}
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Team Members (if group project) */}
            {currentTeacherProject.type === "group" && currentTeacherProject.members.length > 0 && (
              <div className="mb-6">
                <h4 className="text-lg font-semibold text-gray-900 mb-3">Team Members</h4>
                <div className="grid md:grid-cols-2 gap-4">
                  {currentTeacherProject.members.map((member, index) => (
                    <div key={index} className="flex items-center p-3 bg-gray-50 rounded-lg">
                      <div className="w-12 h-12 rounded-full overflow-hidden mr-3">
                        <Image
                          src={member.photo}
                          alt={member.name}
                          width={48}
                          height={48}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1">
                        <h6 className="font-medium text-gray-900">{member.name}</h6>
                        <p className="text-sm text-gray-600">{member.designation}</p>
                        {member.role && <p className="text-xs text-purple-600">{member.role}</p>}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Project Progress/Achievements */}
            {currentTeacherProject.currentProgress && (
              <div className="mb-6">
                <h4 className="text-lg font-semibold text-gray-900 mb-3">Progress: {currentTeacherProject.currentProgress}%</h4>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-purple-600 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${currentTeacherProject.currentProgress}%` }}
                  ></div>
                </div>
              </div>
            )}

            {currentTeacherProject.achievements && (
              <div>
                <h4 className="text-lg font-semibold text-gray-900 mb-3">Achievements</h4>
                <div className="grid md:grid-cols-2 gap-3">
                  {currentTeacherProject.achievements.map((achievement: string, index: number) => (
                    <div key={index} className="flex items-start p-3 bg-green-50 rounded-lg">
                      <Award className="w-5 h-5 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-gray-700">{achievement}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Student Projects Section */}
        {activeTab === "student" && currentStudentProject && (
          <div className="bg-white rounded-xl shadow-sm p-8 mb-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Student Projects</h2>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => prevProject("student")}
                  className="p-2 rounded-lg bg-purple-100 hover:bg-purple-200 transition-colors"
                  disabled={projectData.studentProjects.length <= 1}
                >
                  <ChevronLeft className="w-5 h-5 text-purple-600" />
                </button>
                <span className="text-sm text-gray-600">
                  {currentStudentIndex + 1} of {projectData.studentProjects.length}
                </span>
                <button
                  onClick={() => nextProject("student")}
                  className="p-2 rounded-lg bg-purple-100 hover:bg-purple-200 transition-colors"
                  disabled={projectData.studentProjects.length <= 1}
                >
                  <ChevronRight className="w-5 h-5 text-purple-600" />
                </button>
              </div>
            </div>

            {/* Project Header */}
            <div className="mb-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bold text-gray-900">{currentStudentProject.title}</h3>
                <span className={`px-3 py-1 rounded-full text-sm font-medium border ${getStatusColor(currentStudentProject.status)}`}>
                  {currentStudentProject.status.charAt(0).toUpperCase() + currentStudentProject.status.slice(1)}
                </span>
              </div>
              <p className="text-gray-600 mb-4">{currentStudentProject.description}</p>
              
              <div className="flex items-center gap-4 text-sm">
                <span className={`px-3 py-1 rounded-full ${
                  currentStudentProject.type === "group" 
                    ? "bg-blue-100 text-blue-700" 
                    : "bg-green-100 text-green-700"
                }`}>
                  {currentStudentProject.type === "group" ? (
                    <><Users className="w-4 h-4 inline mr-1" />Group Project</>
                  ) : (
                    <><User className="w-4 h-4 inline mr-1" />Individual Project</>
                  )}
                </span>
                {currentStudentProject.budget && (
                  <span className="text-gray-600">
                    <DollarSign className="w-4 h-4 inline mr-1" />
                    Budget: {currentStudentProject.budget}
                  </span>
                )}
              </div>
            </div>

            {/* Project Incharge (Teacher Supervisor) */}
            {currentStudentProject.incharge && (
              <div className="mb-6">
                <h4 className="text-lg font-semibold text-gray-900 mb-3">Project Incharge</h4>
                <div className="flex items-center p-4 bg-blue-50 rounded-lg">
                  <div className="w-16 h-16 rounded-full overflow-hidden mr-4">
                    <Image
                      src={currentStudentProject.incharge.photo}
                      alt={currentStudentProject.incharge.name}
                      width={64}
                      height={64}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1">
                    <h5 className="font-bold text-gray-900">{currentStudentProject.incharge.name}</h5>
                    <p className="text-gray-600">{currentStudentProject.incharge.designation}</p>
                    <p className="text-sm text-blue-600">Supervising Teacher</p>
                  </div>
                </div>
              </div>
            )}

            {/* Student Leader */}
            <div className="mb-6">
              <h4 className="text-lg font-semibold text-gray-900 mb-3">Student Leader</h4>
              <div className="flex items-center p-4 bg-green-50 rounded-lg">
                <div className="w-16 h-16 rounded-full overflow-hidden mr-4">
                  <Image
                    src={currentStudentProject.leader.photo}
                    alt={currentStudentProject.leader.name}
                    width={64}
                    height={64}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1">
                  <h5 className="font-bold text-gray-900">{currentStudentProject.leader.name}</h5>
                  <p className="text-gray-600">{currentStudentProject.leader.class} • {currentStudentProject.leader.year}</p>
                  <p className="text-sm text-green-600">{currentStudentProject.leader.role}</p>
                  {currentStudentProject.leader.studentId && (
                    <p className="text-xs text-gray-500">ID: {currentStudentProject.leader.studentId}</p>
                  )}
                </div>
                {currentStudentProject.leader.skills && (
                  <div className="text-right">
                    <p className="text-sm font-medium text-gray-700 mb-1">Skills:</p>
                    <div className="flex flex-wrap gap-1 justify-end">
                      {currentStudentProject.leader.skills.slice(0, 3).map((skill, index) => (
                        <span key={index} className="text-xs bg-gray-200 text-gray-700 px-2 py-1 rounded">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Student Team Members */}
            {currentStudentProject.type === "group" && currentStudentProject.members.length > 0 && (
              <div className="mb-6">
                <h4 className="text-lg font-semibold text-gray-900 mb-3">Team Members</h4>
                <div className="grid md:grid-cols-2 gap-4">
                  {currentStudentProject.members.map((member, index) => (
                    <div key={index} className="flex items-center p-3 bg-gray-50 rounded-lg">
                      <div className="w-12 h-12 rounded-full overflow-hidden mr-3">
                        <Image
                          src={member.photo}
                          alt={member.name}
                          width={48}
                          height={48}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1">
                        <h6 className="font-medium text-gray-900">{member.name}</h6>
                        <p className="text-sm text-gray-600">{member.class} • {member.year}</p>
                        {member.role && <p className="text-xs text-purple-600">{member.role}</p>}
                        {member.studentId && <p className="text-xs text-gray-500">ID: {member.studentId}</p>}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Project Progress/Achievements for Students */}
            {currentStudentProject.currentProgress && (
              <div className="mb-6">
                <h4 className="text-lg font-semibold text-gray-900 mb-3">Progress: {currentStudentProject.currentProgress}%</h4>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-green-600 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${currentStudentProject.currentProgress}%` }}
                  ></div>
                </div>
              </div>
            )}

            {currentStudentProject.achievements && Array.isArray(currentStudentProject.achievements) && (
              <div>
                <h4 className="text-lg font-semibold text-gray-900 mb-3">Achievements</h4>
                <div className="grid md:grid-cols-2 gap-3">
                  {currentStudentProject.achievements.map((achievement, index) => (
                    <div key={index} className="flex items-start p-3 bg-green-50 rounded-lg">
                      <Award className="w-5 h-5 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-gray-700">{String(achievement)}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Statistics Summary */}
        {projectData.projectStatistics && (
          <div className="bg-white rounded-xl shadow-sm p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Project Statistics</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="text-center p-4 bg-purple-50 rounded-lg">
                <div className="text-2xl font-bold text-purple-600">
                  {projectData.projectStatistics.totalTeacherProjects?.total || 0}
                </div>
                <div className="text-gray-600">Total Teacher Projects</div>
              </div>
              <div className="text-center p-4 bg-blue-50 rounded-lg">
                <div className="text-2xl font-bold text-blue-600">
                  {projectData.projectStatistics.totalStudentProjects?.total || 0}
                </div>
                <div className="text-gray-600">Total Student Projects</div>
              </div>
              <div className="text-center p-4 bg-green-50 rounded-lg">
                <div className="text-2xl font-bold text-green-600">
                  {projectData.projectStatistics.successRate?.overall || "0%"}
                </div>
                <div className="text-gray-600">Success Rate</div>
              </div>
              <div className="text-center p-4 bg-yellow-50 rounded-lg">
                <div className="text-2xl font-bold text-yellow-600">
                  {projectData.projectStatistics.budgetAllocation?.totalBudget || "Rs. 0"}
                </div>
                <div className="text-gray-600">Total Budget</div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}