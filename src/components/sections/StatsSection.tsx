"use client";

import { useState, useEffect, useRef } from "react";

interface StatItemProps {
  number: number;
  suffix?: string;
  label: string;
  icon: string;
}

function StatItem({ number, suffix = "", label, icon }: StatItemProps) {
  const [displayNumber, setDisplayNumber] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 },
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (isVisible) {
      const duration = 2000;
      const increment = number / (duration / 16);
      let current = 0;

      const timer = setInterval(() => {
        current += increment;
        if (current >= number) {
          setDisplayNumber(number);
          clearInterval(timer);
        } else {
          setDisplayNumber(Math.floor(current));
        }
      }, 16);

      return () => clearInterval(timer);
    }
  }, [isVisible, number]);

  return (
    <div
      ref={ref}
      className="text-center p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
    >
      <div className="mb-4">
        <i className={`${icon} text-4xl text-purple-600`}></i>
      </div>
      <div className="text-4xl font-bold text-purple-700 mb-2">
        {displayNumber}
        {suffix}
      </div>
      <div className="text-gray-600 font-medium">{label}</div>
    </div>
  );
}

export default function StatsSection() {
  const stats = [
    {
      number: 300,
      suffix: "+",
      label: "Students",
      icon: "fas fa-user-graduate",
    },
    {
      number: 25,
      suffix: "+",
      label: "Qualified Teachers",
      icon: "fas fa-chalkboard-teacher",
    },
    {
      number: 50,
      suffix: "+",
      label: "Years of Excellence",
      icon: "fas fa-calendar-alt",
    },
    { number: 98, suffix: "%", label: "Success Rate", icon: "fas fa-trophy" },
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-purple-700 mb-4">
            Our Achievement in Numbers
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Over five decades of educational excellence, building futures and
            nurturing minds in the heart of Matale district.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <StatItem
              key={index}
              number={stat.number}
              suffix={stat.suffix}
              label={stat.label}
              icon={stat.icon}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
