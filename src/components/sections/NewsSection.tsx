"use client";
import dynamic from "next/dynamic";

// Loading component that shows while the client component loads
const LoadingComponent = () => (
  <div className="min-h-screen bg-gray-50 flex items-center justify-center">
    <div className="text-center">
      <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mb-4"></div>
      <p className="text-gray-600 text-lg">Loading KTMV News...</p>
    </div>
  </div>
);

// Dynamically import the client component with NO server-side rendering
const NewsClientComponent = dynamic(() => import("./NewsClientComponent"), {
  ssr: false, // This is the key - NO server rendering
  loading: () => <LoadingComponent />,
});

// Simple wrapper component
const NewsSection = () => {
  return <NewsClientComponent />;
};

export default NewsSection;
