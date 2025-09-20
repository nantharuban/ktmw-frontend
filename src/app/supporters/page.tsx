"use client";

import { useState } from "react";
import Image from "next/image";
import data from "@/data/pages/supporters.json";

// Types
interface Supporter {
  id: string;
  name: string;
  photo: string;
}

export default function Supporters() {
  const [searchTerm, setSearchTerm] = useState("");

  // Filter supporters based on search term
  const filterSupporters = (supporters: Supporter[]) => {
    if (!searchTerm) return supporters;
    return supporters.filter(supporter =>
      supporter.name.toLowerCase().includes(searchTerm.toLowerCase())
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
            placeholder="Search supporters..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
          />
        </div>
      </div>

      {/* Individual Supporters Section */}
      <div className="mb-12">
        <h2 className="text-2xl font-bold text-purple-700 mb-6 text-center">
          {data.individualSupporters.title}
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filterSupporters(data.individualSupporters.supporters as Supporter[]).map((supporter: Supporter) => (
            <SupporterCard key={supporter.id} supporter={supporter} />
          ))}
        </div>
      </div>

      {/* Organization Supporters Section */}
      <div className="bg-gray-50 rounded-lg p-6">
        <h2 className="text-2xl font-bold text-purple-700 mb-6 text-center">
          {data.organizationSupporters.title}
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filterSupporters(data.organizationSupporters.supporters as Supporter[]).map((supporter: Supporter) => (
            <SupporterCard key={supporter.id} supporter={supporter} />
          ))}
        </div>
      </div>

      {/* Thank You Section */}
      <div className="mt-12 text-center bg-purple-50 rounded-lg p-8">
        <h3 className="text-2xl font-bold text-purple-700 mb-4">Thank You</h3>
        <p className="text-lg text-gray-700 max-w-3xl mx-auto">
          We extend our heartfelt gratitude to all our supporters for their continued commitment 
          to education and their invaluable contributions to KTMV's growth and success.
        </p>
      </div>
    </div>
  );
}

// Supporter Card Component
function SupporterCard({ supporter }: { supporter: Supporter }) {
  const [imageError, setImageError] = useState(false);

  const getInitials = (name: string) => {
    return name.split(" ").map(n => n[0]).join("").toUpperCase();
  };

  return (
    <div className="bg-white rounded-lg shadow-md border hover:shadow-lg transition-shadow p-4 text-center">
      {/* Photo */}
      <div className="w-20 h-20 mx-auto mb-3 bg-gray-200 rounded-full overflow-hidden">
        {!imageError ? (
          <Image
            src={supporter.photo}
            alt={supporter.name}
            width={80}
            height={80}
            className="w-full h-full object-cover"
            onError={() => setImageError(true)}
          />
        ) : (
          <div className="w-full h-full bg-purple-600 flex items-center justify-center text-white font-bold text-lg">
            {getInitials(supporter.name)}
          </div>
        )}
      </div>
      
      {/* Name */}
      <h4 className="font-semibold text-gray-800 text-sm leading-tight">
        {supporter.name}
      </h4>
    </div>
  );
}