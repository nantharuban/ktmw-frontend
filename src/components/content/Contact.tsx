"use client";
import data from "@/data/pages/contact.json";

export default function Contact() {
  return (
    <section className="py-12 px-4 max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold text-purple-700 mb-2">{data.title}</h1>
      <h2 className="text-xl text-gray-600 mb-6">{data.subtitle}</h2>
      {data.content.map((para, i) => (
        <p key={i} className="mb-4 text-gray-700 leading-relaxed">
          {para}
        </p>
      ))}
    </section>
  );
}
