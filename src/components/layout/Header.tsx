"use client";

import React, { useState } from "react";
import Link from "next/link";
import { 
  GlobeAltIcon, 
  ChevronDownIcon,
  Bars3Icon,
  XMarkIcon
} from "@heroicons/react/24/outline";
import {
  CheckCircleIcon,
  ClockIcon,
  CalendarIcon,
  CogIcon,
  UsersIcon
} from "@heroicons/react/24/solid";

// ✅ Import navigation from JSON
import navigationData from '@/data/navigation.json';

// ✅ Define TypeScript interface for navigation items
export interface NavItem {
  name: string;
  href: string;
  description?: string;
  icon?: keyof typeof IconMap;
  dropdown?: NavItem[];
}

// ✅ Define IconMap with const assertion for strict typing
const IconMap = {
  UsersIcon,
  CogIcon,
  CheckCircleIcon,
  ClockIcon,
  CalendarIcon
} as const;

// ✅ Type assertion to remove red line
const navigation: NavItem[] = navigationData as NavItem[];

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [currentLang, setCurrentLang] = useState("EN");
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  const languages = [
    { code: "EN", name: "English" },
    { code: "த", name: "தமிழ்" },
    { code: "සි", name: "සිංහල" }
  ];

  const closeMenus = () => {
    setIsMenuOpen(false);
    setOpenDropdown(null);
  };

  return (
    <header className="bg-white/95 backdrop-blur-md shadow-lg sticky top-0 z-50 overflow-visible">
      <div className="container mx-auto px-4 relative z-50">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3" onClick={closeMenus}>
            <div className="w-12 h-12 bg-purple-700 rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-lg">K</span>
            </div>
            <div className="hidden sm:block">
              <div className="text-xl font-bold text-purple-700">KTMV</div>
              <div className="text-xs text-gray-600">Tamil Maha Vidyalayam</div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navigation.map((item) => (
              <div key={item.name} className="relative group">
                {item.dropdown ? (
                  <div className="relative">
                    <button
                      onClick={() => {
                        setOpenDropdown(openDropdown === item.name ? null : item.name);
                      }}
                      className="flex items-center text-gray-700 hover:text-purple-700 font-medium transition-colors"
                    >
                      {item.name}
                      <ChevronDownIcon className="w-4 h-4 ml-1" />
                    </button>
                    
                    {openDropdown === item.name && (
                      <div className="absolute top-full left-0 mt-2 w-72 bg-white rounded-lg shadow-lg border border-gray-200 z-10">
                        <div className="py-2">
                          {item.dropdown.map((subItem) => {
                            const IconComponent = subItem.icon ? IconMap[subItem.icon] : null;

                            return (
                              <Link
                                key={subItem.name}
                                href={subItem.href}
                                className="flex items-start px-4 py-3 text-gray-700 hover:text-purple-700 hover:bg-purple-50 transition-colors"
                                onClick={() => setOpenDropdown(null)}
                              >
                                {IconComponent && (
                                  <IconComponent className="w-5 h-5 mt-0.5 mr-3 text-purple-600" />
                                )}
                                <div>
                                  <div className="font-medium">{subItem.name}</div>
                                  {subItem.description && (
                                    <div className="text-sm text-gray-500">{subItem.description}</div>
                                  )}
                                </div>
                              </Link>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                ) : (
                  <Link
                    href={item.href}
                    className="text-gray-700 hover:text-purple-700 font-medium transition-colors"
                    onClick={closeMenus}
                  >
                    {item.name}
                  </Link>
                )}
              </div>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center space-x-4">
            {/* Language Switcher */}
            <div className="relative group">
              <button className="flex items-center space-x-1 text-gray-700 hover:text-purple-700">
                <GlobeAltIcon className="w-5 h-5" />
                <span>{currentLang}</span>
                <ChevronDownIcon className="w-4 h-4" />
              </button>
              <div className="absolute top-full right-0 mt-2 w-32 bg-white rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
                {languages.map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => setCurrentLang(lang.code)}
                    className="block w-full text-left px-4 py-2 text-gray-700 hover:text-purple-700 hover:bg-gray-50 first:rounded-t-lg last:rounded-b-lg"
                  >
                    {lang.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Login Button */}
            <Link
              href="/login"
              className="bg-purple-700 hover:bg-purple-800 text-white px-4 py-2 rounded-lg font-medium transition-colors"
              onClick={closeMenus}
            >
              Login
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 text-gray-700 hover:text-purple-700"
          >
            {isMenuOpen ? (
              <XMarkIcon className="w-6 h-6" />
            ) : (
              <Bars3Icon className="w-6 h-6" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden fixed inset-x-0 top-16 bg-white shadow-lg z-50 border-b max-h-[calc(100vh-4rem)] overflow-y-auto">
            <div className="px-4 pt-4 pb-6 space-y-1">
              {navigation.map((item) => (
                <div key={item.name} className="border-b border-gray-50 pb-2 last:border-b-0">
                  {item.dropdown ? (
                    <div>
                      <div className="px-2 py-2 font-semibold text-gray-800 bg-gray-50 rounded-md mb-2">
                        {item.name}
                      </div>
                      <div className="ml-3 space-y-1">
                        {item.dropdown.map((subItem) => (
                          <Link
                            key={subItem.name}
                            href={subItem.href}
                            className="block px-3 py-2 text-gray-700 hover:text-purple-700 hover:bg-purple-50 rounded"
                            onClick={closeMenus}
                          >
                            {subItem.name}
                          </Link>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <Link
                      href={item.href}
                      className="block px-3 py-3 font-medium text-gray-800 hover:text-purple-700 hover:bg-gray-50 rounded-lg transition"
                      onClick={closeMenus}
                    >
                      {item.name}
                    </Link>
                  )}
                </div>
              ))}

              <div className="pt-4 mt-4 border-t">
                <div className="text-sm font-medium text-gray-500 mb-3 px-2">Language</div>
                <div className="flex flex-wrap gap-2 px-2 mb-4">
                  {languages.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => {
                        setCurrentLang(lang.code);
                        closeMenus();
                      }}
                      className={`px-3 py-1.5 text-sm rounded-full transition-colors font-medium ${
                        currentLang === lang.code
                          ? 'bg-purple-100 text-purple-700'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      {lang.name}
                    </button>
                  ))}
                </div>
                <Link
                  href="/login"
                  className="block mx-3 px-4 py-3 bg-purple-700 text-white text-center rounded-lg font-medium hover:bg-purple-800 transition-colors"
                  onClick={closeMenus}
                >
                  Login
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Backdrop */}
      {openDropdown && (
        <div
          className="fixed inset-0 z-0"
          onClick={() => setOpenDropdown(null)}
        />
      )}
    </header>
  );
}