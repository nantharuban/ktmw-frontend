"use client";

import { useState } from "react";
import Image from "next/image";
import data from "@/data/pages/curriculum.json";

// Types for better TypeScript support
interface Personnel {
  name: string;
  image: string;
  title: string;
}

interface ClassData {
  name: string;
  classTeacher: Personnel;
  subjects: string[];
}

interface GradeSection {
  id: string;
  grades: string;
  stream?: string;
  sectionalHead: Personnel;
  classes: ClassData[];
}

export default function Curriculum() {
  const [expandedSections, setExpandedSections] = useState<Set<string>>(new Set());
  const [expandedClasses, setExpandedClasses] = useState<Set<string>>(new Set());

  const toggleSection = (sectionId: string) => {
    const newExpanded = new Set(expandedSections);
    if (newExpanded.has(sectionId)) {
      newExpanded.delete(sectionId);
    } else {
      newExpanded.add(sectionId);
    }
    setExpandedSections(newExpanded);
  };

  const toggleClass = (classId: string) => {
    const newExpanded = new Set(expandedClasses);
    if (newExpanded.has(classId)) {
      newExpanded.delete(classId);
    } else {
      newExpanded.add(classId);
    }
    setExpandedClasses(newExpanded);
  };

  return (
    <div className="py-12 px-4 max-w-6xl mx-auto">
      {/* Page Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-purple-700 mb-2">{data.title}</h1>
        <h2 className="text-xl text-gray-600 mb-4">{data.subtitle}</h2>
        <p className="text-lg text-purple-600 font-semibold">Academic Year {data.academicYear}</p>
      </div>

      {/* Deputy Principal Section */}
      <div className="bg-purple-50 rounded-lg p-6 mb-8">
        <PersonnelCard person={data.deputyPrincipal} />
      </div>

      {/* Main Sections */}
      {data.sections.map((section: any) => (
        <div key={section.id} className="mb-12">
          {section.type === "hierarchy" && (
            <HierarchySection 
              section={section}
              expandedSections={expandedSections}
              expandedClasses={expandedClasses}
              toggleSection={toggleSection}
              toggleClass={toggleClass}
            />
          )}
          
          {section.type === "process" && (
            <ProcessSection 
              section={section}
              curriculumManager={data.curriculumManager}
            />
          )}
          
          {section.type === "cards" && (
            <AchievementsSection section={section} />
          )}
        </div>
      ))}
    </div>
  );
}

// Personnel Card Component
function PersonnelCard({ person }: { person: Personnel }) {
  const [imageError, setImageError] = useState(false);
  
  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  };

  return (
    <div className="flex items-center space-x-4">
      <div className="w-16 h-16 bg-gray-200 rounded-full overflow-hidden flex-shrink-0">
        {!imageError ? (
          <Image
            src={person.image}
            alt={person.name}
            width={64}
            height={64}
            className="w-full h-full object-cover"
            onError={() => setImageError(true)}
          />
        ) : (
          <div className="w-full h-full bg-purple-600 flex items-center justify-center text-white font-bold text-sm">
            {getInitials(person.name)}
          </div>
        )}
      </div>
      <div>
        <h3 className="text-lg font-bold text-purple-700">{person.name}</h3>
        <p className="text-gray-600">{person.title}</p>
      </div>
    </div>
  );
}

// Hierarchy Section Component
function HierarchySection({ section, expandedSections, expandedClasses, toggleSection, toggleClass }: any) {
  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <h2 className="text-2xl font-bold text-purple-700 mb-6">{section.title}</h2>
      
      <div className="space-y-4">
        {section.gradeSections.map((gradeSection: GradeSection) => (
          <div key={gradeSection.id} className="border rounded-lg">
            {/* Grade Section Header */}
            <button
              onClick={() => toggleSection(gradeSection.id)}
              className="w-full p-4 text-left bg-gray-50 hover:bg-gray-100 rounded-t-lg flex items-center justify-between"
            >
              <div className="flex items-center space-x-4">
                <span className="text-lg font-semibold text-purple-700">
                  Section {gradeSection.grades} {gradeSection.stream && `(${gradeSection.stream})`}
                </span>
              </div>
              <span className="text-purple-600">
                {expandedSections.has(gradeSection.id) ? '−' : '+'}
              </span>
            </button>

            {/* Expanded Content */}
            {expandedSections.has(gradeSection.id) && (
              <div className="p-4 border-t bg-white">
                {/* Sectional Head */}
                <div className="mb-4 p-3 bg-purple-50 rounded">
                  <PersonnelCard person={gradeSection.sectionalHead} />
                </div>

                {/* Classes */}
                <div className="space-y-3">
                  {gradeSection.classes.map((classData: ClassData) => {
                    const classId = `${gradeSection.id}-${classData.name}`;
                    return (
                      <div key={classId} className="border rounded">
                        <button
                          onClick={() => toggleClass(classId)}
                          className="w-full p-3 text-left bg-gray-25 hover:bg-gray-50 rounded-t flex items-center justify-between"
                        >
                          <span className="font-medium text-gray-700">Class {classData.name}</span>
                          <span className="text-gray-500">
                            {expandedClasses.has(classId) ? '−' : '+'}
                          </span>
                        </button>

                        {expandedClasses.has(classId) && (
                          <div className="p-3 border-t bg-white">
                            {/* Class Teacher */}
                            <div className="mb-3">
                              <PersonnelCard person={classData.classTeacher} />
                            </div>

                            {/* Subjects */}
                            <div>
                              <h4 className="font-medium text-gray-700 mb-2">Subjects:</h4>
                              <div className="flex flex-wrap gap-2">
                                {classData.subjects.map((subject: string, index: number) => (
                                  <span
                                    key={index}
                                    className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm"
                                  >
                                    {subject}
                                  </span>
                                ))}
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

// Process Section Component
function ProcessSection({ section, curriculumManager }: any) {
  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <h2 className="text-2xl font-bold text-purple-700 mb-2">{section.title}</h2>
      <p className="text-lg text-gray-600 mb-6">{section.subtitle}</p>
      
      {/* Curriculum Manager */}
      <div className="bg-green-50 rounded-lg p-4 mb-6">
        <PersonnelCard person={curriculumManager} />
      </div>

      {/* Processes Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {section.processes.map((process: any, index: number) => (
          <div key={process.id} className="bg-gray-50 rounded-lg p-4 hover:shadow-md transition-shadow">
            <div className="flex items-start space-x-3">
              <span className="flex-shrink-0 w-8 h-8 bg-purple-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                {index + 1}
              </span>
              <div>
                <h3 className="font-semibold text-gray-800 mb-2">{process.title}</h3>
                <p className="text-sm text-gray-600">{process.description}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// Achievements Section Component  
function AchievementsSection({ section }: any) {
  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <h2 className="text-2xl font-bold text-purple-700 mb-2">{section.title}</h2>
      <p className="text-lg text-gray-600 mb-6">{section.subtitle}</p>
      
      {/* Committee Head */}
      <div className="bg-blue-50 rounded-lg p-4 mb-6">
        <PersonnelCard person={section.committee} />
      </div>

      {/* Achievement Cards */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {section.achievementCards.map((card: any) => (
          <div key={card.id} className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg p-6 text-center hover:shadow-lg transition-shadow">
            <div className="text-3xl mb-3">{card.icon}</div>
            <div className="text-3xl font-bold text-purple-700 mb-2">{card.value}</div>
            <h3 className="font-semibold text-gray-800 mb-2">{card.title}</h3>
            <p className="text-sm text-gray-600 mb-1">{card.subtitle}</p>
            <p className="text-xs text-gray-500">{card.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}