// src/types/navigation.ts

import {
  CheckCircleIcon,
  ClockIcon,
  CalendarIcon,
  CogIcon,
  UsersIcon
} from "@heroicons/react/24/solid";

// Define IconMap keys as a type
export type IconName = 
  | "UsersIcon"
  | "CogIcon"
  | "CheckCircleIcon"
  | "ClockIcon"
  | "CalendarIcon";

// Define NavItem interface
export interface NavItem {
  name: string;
  href: string;
  description?: string;
  icon?: IconName;       // ✅ Now strictly typed to only allowed icon names
  dropdown?: NavItem[];
}