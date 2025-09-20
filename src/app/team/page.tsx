"use client";

import { useState } from "react";
import Image from "next/image";
import data from "@/data/pages/team.json";

// Types
interface TeamMember {
  id: string;
  name: string;
  photo: string;
  position: string;
  department?: string;
  category: "academic" | "non_academic";
  education?: string[];
  professional?: string[];
  others?: string[];
  joinedDate: string;
  experienceYears: number;
  email: string;
  extension?: string;
  subjects?: string[];
  responsibilities?: string[];
  languages: string[];
}

export default function Team() {
  const [searchTerm, setSearchTerm] = useState("");
  const [expandedCards, setExpandedCards] = useState<Set<string>>(new Set());

  const toggleCard = (memberId: string) => {
    const newExpanded = new Set(expandedCards);
    if (newExpanded.has(memberId)) {
      newExpanded.delete(memberId);
    } else {
      newExpanded.add(memberId);
    }
    setExpandedCards(newExpanded);
  };

  // Filter team members based on search term
  const filterMembers = (members: TeamMember[]) => {
    if (!searchTerm) return members;
    return members.filter(member =>
      member.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      member.position.toLowerCase().includes(searchTerm.toLowerCase()) ||
      member.department?.toLowerCase().includes(searchTerm.toLowerCase())
    );
  };

  return (
    <div className="py-12 px-4 max-w-6xl mx-auto">
      {/* Page Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-purple-700 mb-2">{data.title}</h1>
        <h2 className="text-xl text-gray-600 mb-4">{data.subtitle}</h2>
        <p className="text-lg text-gray-700 max-w-4xl mx-auto leading-relaxed">
          {data.description}
        </p>
        <p className="text-lg text-purple-600 font-semibold mt-4">
          Academic Year {data.academicYear}
        </p>
      </div>

      {/* Search Bar */}
      <div className="mb-8">
        <div className="max-w-md mx-auto">
          <input
            type="text"
            placeholder="Search team members..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
          />
        </div>
      </div>

      {/* Academic Staff Section */}
      <div className="mb-12">
        <h2 className="text-2xl font-bold text-purple-700 mb-6 text-center">
          {data.academicStaff.title}
        </h2>

        {/* Leadership Team */}
        <div className="mb-8">
          <h3 className="text-xl font-bold text-gray-800 mb-4">Leadership Team</h3>
          <div className="space-y-4">
            {filterMembers(data.academicStaff.leadership as TeamMember[]).map((member: TeamMember) => (
              <TeamMemberCard
                key={member.id}
                member={member}
                isExpanded={expandedCards.has(member.id)}
                onToggle={() => toggleCard(member.id)}
              />
            ))}
          </div>
        </div>

        {/* Consultant Team */}
        <div className="mb-8">
          <h3 className="text-xl font-bold text-gray-800 mb-4">Consultant Team</h3>
          <div className="grid md:grid-cols-2 gap-4">
            {filterMembers(data.academicStaff.consultantTeam as TeamMember[]).map((member: TeamMember) => (
              <TeamMemberCard
                key={member.id}
                member={member}
                isExpanded={expandedCards.has(member.id)}
                onToggle={() => toggleCard(member.id)}
              />
            ))}
          </div>
        </div>

        {/* Section Heads */}
        <div className="mb-8">
          <h3 className="text-xl font-bold text-gray-800 mb-4">Section Heads</h3>
          <div className="grid md:grid-cols-2 gap-4">
            {filterMembers(data.academicStaff.sectionHeads as TeamMember[]).map((member: TeamMember) => (
              <TeamMemberCard
                key={member.id}
                member={member}
                isExpanded={expandedCards.has(member.id)}
                onToggle={() => toggleCard(member.id)}
              />
            ))}
          </div>
        </div>

        {/* Class Teachers */}
        <div className="mb-8">
          <h3 className="text-xl font-bold text-gray-800 mb-4">Class Teachers</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filterMembers(data.academicStaff.classTeachers as TeamMember[]).map((member: TeamMember) => (
              <TeamMemberCard
                key={member.id}
                member={member}
                isExpanded={expandedCards.has(member.id)}
                onToggle={() => toggleCard(member.id)}
              />
            ))}
          </div>
        </div>

        {/* Subject Incharge */}
        {data.academicStaff.subjectIncharge && data.academicStaff.subjectIncharge.length > 0 && (
          <div className="mb-8">
            <h3 className="text-xl font-bold text-gray-800 mb-4">Subject Incharge</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filterMembers(data.academicStaff.subjectIncharge as TeamMember[]).map((member: TeamMember) => (
                <TeamMemberCard
                  key={member.id}
                  member={member}
                  isExpanded={expandedCards.has(member.id)}
                  onToggle={() => toggleCard(member.id)}
                />
              ))}
            </div>
          </div>
        )}

        {/* 👇 SUPPORTING STAFF — ADDED HERE 👇 */}
        {data.supportStaff && data.supportStaff.members && data.supportStaff.members.length > 0 && (
          <div className="mb-8">
            <h3 className="text-xl font-bold text-gray-800 mb-4">Supporting Staff</h3>
            <div className="grid md:grid-cols-2 gap-4">
              {filterMembers(data.supportStaff.members as TeamMember[]).map((member: TeamMember) => (
                <TeamMemberCard
                  key={member.id}
                  member={member}
                  isExpanded={expandedCards.has(member.id)}
                  onToggle={() => toggleCard(member.id)}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// Team Member Card Component
function TeamMemberCard({
  member,
  isExpanded,
  onToggle
}: {
  member: TeamMember;
  isExpanded: boolean;
  onToggle: () => void;
}) {
  const [imageError, setImageError] = useState(false);

  const getInitials = (name: string) => {
    return name.split(" ").map(n => n[0]).join("").toUpperCase();
  };

  return (
    <div className="bg-white rounded-lg shadow-md border hover:shadow-lg transition-shadow">
      {/* Basic Info Header */}
      <div className="p-4">
        <div className="flex items-center space-x-4 mb-3">
          <div className="w-12 h-12 bg-gray-200 rounded-full overflow-hidden flex-shrink-0">
            {!imageError ? (
              <Image
                src={member.photo}
                alt={member.name}
                width={48}
                height={48}
                className="w-full h-full object-cover"
                onError={() => setImageError(true)}
              />
            ) : (
              <div className="w-full h-full bg-purple-600 flex items-center justify-center text-white font-bold text-xs">
                {getInitials(member.name)}
              </div>
            )}
          </div>
          <div className="flex-1">
            <h4 className="font-bold text-gray-800">{member.name}</h4>
            <p className="text-sm text-purple-600 font-medium">{member.position}</p>
            {member.department && (
              <p className="text-xs text-gray-600">{member.department}</p>
            )}
          </div>
        </div>

        {/* Contact Info */}
        <div className="bg-gray-50 rounded p-2 mb-3">
          <div className="flex items-center justify-between text-xs">
            <span className="text-gray-600">📧 {member.email}</span>
            {member.extension && (
              <span className="text-gray-600">📞 Ext: {member.extension}</span>
            )}
          </div>
        </div>

        {/* Experience Badge */}
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">
            {member.experienceYears} years experience
          </span>
          <span className="text-xs text-gray-500">
            Joined: {new Date(member.joinedDate).getFullYear()}
          </span>
        </div>

        {/* Expand/Collapse Button */}
        <button
          onClick={onToggle}
          className="w-full text-center text-purple-600 hover:text-purple-800 text-sm font-medium py-2 border-t"
        >
          {isExpanded ? "Show Less" : "Show More"} {isExpanded ? "▲" : "▼"}
        </button>
      </div>

      {/* Expanded Details */}
      {isExpanded && (
        <div className="px-4 pb-4 border-t bg-gray-50">
          <div className="space-y-3 pt-3">
            
            {/* Education - Only show if exists */}
            {member.education && member.education.length > 0 && (
              <QualificationSection title="Education" items={member.education} />
            )}

            {/* Professional - Only show if exists */}
            {member.professional && member.professional.length > 0 && (
              <QualificationSection title="Professional" items={member.professional} />
            )}

            {/* Others - Only show if exists */}
            {member.others && member.others.length > 0 && (
              <QualificationSection title="Others" items={member.others} />
            )}

            {/* Subjects - Only show for academic staff if exists */}
            {member.subjects && member.subjects.length > 0 && (
              <div>
                <h5 className="text-xs font-semibold text-gray-700 mb-1">Subjects</h5>
                <div className="flex flex-wrap gap-1">
                  {member.subjects.map((subject, index) => (
                    <span
                      key={index}
                      className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded"
                    >
                      {subject}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Responsibilities - Only show for non-academic staff if exists */}
            {member.responsibilities && member.responsibilities.length > 0 && (
              <div>
                <h5 className="text-xs font-semibold text-gray-700 mb-1">Responsibilities</h5>
                <div className="flex flex-wrap gap-1">
                  {member.responsibilities.map((responsibility, index) => (
                    <span
                      key={index}
                      className="text-xs bg-orange-100 text-orange-800 px-2 py-1 rounded"
                    >
                      {responsibility}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Languages - Only show if exists */}
            {member.languages && member.languages.length > 0 && (
              <div>
                <h5 className="text-xs font-semibold text-gray-700 mb-1">Languages</h5>
                <div className="flex flex-wrap gap-1">
                  {member.languages.map((language, index) => (
                    <span
                      key={index}
                      className="text-xs bg-purple-100 text-purple-800 px-2 py-1 rounded"
                    >
                      {language}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

// Qualification Section Component (Conditional Rendering)
function QualificationSection({ title, items }: { title: string; items: string[] }) {
  if (!items || items.length === 0) return null;

  return (
    <div>
      <h5 className="text-xs font-semibold text-gray-700 mb-1">{title}</h5>
      <ul className="text-xs text-gray-600 space-y-1">
        {items.map((item, index) => (
          <li key={index} className="flex items-start">
            <span className="text-purple-500 mr-2">•</span>
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}