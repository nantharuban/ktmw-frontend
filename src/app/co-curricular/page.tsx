"use client";

import { useState } from "react";
import Image from "next/image";
import data from "@/data/pages/co-curricular.json";

// Types
interface Personnel {
  name: string;
  image: string;
  title: string;
}

interface Activity {
  name: string;
  inCharge: Personnel;
  status: "active" | "not_implemented";
  description: string;
}

interface Achievement {
  eventName: string;
  photos: string[];
  section: string;
  inChargeTeacher: string;
  participants: string[];
  award: string;
  date: string;
}

export default function CoCurricular() {
  const [expandedSections, setExpandedSections] = useState<Set<string>>(new Set());
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState<{ [key: string]: number }>({});

  const toggleSection = (sectionId: string) => {
    const newExpanded = new Set(expandedSections);
    if (newExpanded.has(sectionId)) {
      newExpanded.delete(sectionId);
    } else {
      newExpanded.add(sectionId);
    }
    setExpandedSections(newExpanded);
  };

  const nextPhoto = (eventKey: string, totalPhotos: number) => {
    setSelectedPhotoIndex(prev => ({
      ...prev,
      [eventKey]: ((prev[eventKey] || 0) + 1) % totalPhotos
    }));
  };

  const prevPhoto = (eventKey: string, totalPhotos: number) => {
    setSelectedPhotoIndex(prev => ({
      ...prev,
      [eventKey]: ((prev[eventKey] || 0) - 1 + totalPhotos) % totalPhotos
    }));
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

      {/* Assistant Principal Section */}
      <div className="bg-purple-50 rounded-lg p-6 mb-8">
        <PersonnelCard person={data.assistantPrincipal} />
      </div>

      {/* Development Sections */}
      <div className="mb-12">
        <h2 className="text-2xl font-bold text-purple-700 mb-6 text-center">
          Development Programs
        </h2>
        <div className="space-y-4">
          {data.developmentSections.map((section: any) => (
            <div key={section.id} className="bg-white rounded-lg shadow-lg border">
              {/* Section Header */}
              <button
                onClick={() => toggleSection(section.id)}
                className="w-full p-6 text-left hover:bg-gray-50 rounded-t-lg flex items-center justify-between"
              >
                <div className="flex items-center space-x-4">
                  <span className="text-3xl">{section.icon}</span>
                  <div>
                    <h3 className="text-xl font-bold text-purple-700">
                      {section.title}
                    </h3>
                    <p className="text-gray-600">{section.description}</p>
                  </div>
                </div>
                <span className="text-purple-600 text-2xl">
                  {expandedSections.has(section.id) ? "−" : "+"}
                </span>
              </button>

              {/* Expanded Content */}
              {expandedSections.has(section.id) && (
                <div className="p-6 border-t bg-gray-50">
                  <div className="grid md:grid-cols-2 gap-6">
                    {section.activities.map((activity: Activity, index: number) => (
                      <ActivityCard key={index} activity={activity} />
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Achievements Section */}
      <div className="bg-white rounded-lg shadow-lg p-6">
        <h2 className="text-2xl font-bold text-purple-700 mb-6 text-center">
          {data.achievements.title}
        </h2>

        {data.achievements.categories.map((category: any) => (
          <div key={category.id} className="mb-8">
            <h3 className="text-xl font-bold text-gray-800 mb-4">{category.title}</h3>
            <div className="grid md:grid-cols-2 gap-6">
              {category.events.map((event: Achievement, eventIndex: number) => (
                <AchievementCard
                  key={eventIndex}
                  event={event}
                  eventIndex={`${category.id}-${eventIndex}`}
                  selectedPhotoIndex={selectedPhotoIndex}
                  nextPhoto={nextPhoto}
                  prevPhoto={prevPhoto}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// Personnel Card Component
function PersonnelCard({ person }: { person: Personnel }) {
  const [imageError, setImageError] = useState(false);

  const getInitials = (name: string) => {
    return name.split(" ").map(n => n[0]).join("").toUpperCase();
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

// Activity Card Component
function ActivityCard({ activity }: { activity: Activity }) {
  const statusColor =
    activity.status === "active"
      ? "bg-green-100 text-green-800"
      : "bg-yellow-100 text-yellow-800";

  const statusText =
    activity.status === "active" ? "Active" : "Not Implemented Yet";

  return (
    <div className="bg-white rounded-lg p-4 border hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-3">
        <h4 className="font-bold text-gray-800">{activity.name}</h4>
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${statusColor}`}>
          {statusText}
        </span>
      </div>

      <p className="text-gray-600 text-sm mb-3">{activity.description}</p>

      <div className="border-t pt-3">
        <PersonnelCard person={activity.inCharge} />
      </div>
    </div>
  );
}

// Achievement Card Component
function AchievementCard({
  event,
  eventIndex,
  selectedPhotoIndex,
  nextPhoto,
  prevPhoto,
}: {
  event: Achievement;
  eventIndex: string;
  selectedPhotoIndex: { [key: string]: number };
  nextPhoto: (eventKey: string, totalPhotos: number) => void;
  prevPhoto: (eventKey: string, totalPhotos: number) => void;
}) {
  const [imageError, setImageError] = useState(false);
  const currentPhotoIndex = selectedPhotoIndex[eventIndex] || 0;

  return (
    <div className="bg-white border rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
      {/* Photo Gallery */}
      {event.photos.length > 0 && (
        <div className="relative h-48 bg-white flex items-center justify-center">
          {!imageError ? (
            <Image
              src={event.photos[currentPhotoIndex]}
              alt={`${event.eventName} photo ${currentPhotoIndex + 1}`}
              fill
              className="object-contain"
              onError={() => setImageError(true)}
            />
          ) : (
            <div className="w-full h-full bg-gray-200 flex items-center justify-center text-gray-600">
              <span>📸 Photo Gallery</span>
            </div>
          )}

          {/* Photo Navigation */}
          {event.photos.length > 1 && (
            <>
              <button
                onClick={() => prevPhoto(eventIndex, event.photos.length)}
                className="absolute left-2 top-1/2 transform -translate-y-1/2 
                           bg-black bg-opacity-50 text-white p-2 rounded-full hover:bg-opacity-75"
              >
                ‹
              </button>
              <button
                onClick={() => nextPhoto(eventIndex, event.photos.length)}
                className="absolute right-2 top-1/2 transform -translate-y-1/2 
                           bg-black bg-opacity-50 text-white p-2 rounded-full hover:bg-opacity-75"
              >
                ›
              </button>
              <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 
                              bg-black bg-opacity-50 text-white px-2 py-1 rounded text-xs">
                {currentPhotoIndex + 1} / {event.photos.length}
              </div>
            </>
          )}
        </div>
      )}

      {/* Event Details */}
      <div className="p-4">
        <h4 className="font-bold text-gray-800 mb-2">{event.eventName}</h4>
        <p className="text-sm text-gray-600 mb-2">{event.section}</p>
        <p className="text-sm text-purple-600 font-medium mb-2">
          In-charge: {event.inChargeTeacher}
        </p>

        <div className="bg-green-50 rounded p-2 mb-3">
          <p className="text-sm font-medium text-green-800">🏆 {event.award}</p>
          <p className="text-xs text-green-600">{event.date}</p>
        </div>

        <div>
          <p className="text-xs text-gray-600 mb-1">Participants:</p>
          <div className="flex flex-wrap gap-1">
            {event.participants.slice(0, 3).map((participant, index) => (
              <span
                key={index}
                className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded"
              >
                {participant}
              </span>
            ))}
            {event.participants.length > 3 && (
              <span className="text-xs text-gray-500">
                +{event.participants.length - 3} more
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
