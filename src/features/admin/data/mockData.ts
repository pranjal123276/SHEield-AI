import { Alert, Stat, User } from "../types";

export const stats: Stat[] = [
  {
    title: "Total Users",
    value: "2,548",
    color: "bg-pink-500",
  },
  {
    title: "SOS Alerts",
    value: "58",
    color: "bg-red-500",
  },
  {
    title: "Community Posts",
    value: "420",
    color: "bg-blue-500",
  },
  {
    title: "Evidence Files",
    value: "132",
    color: "bg-indigo-500",
  },
];

export const users: User[] = [
  {
    id: 1,
    name: "Priya Sharma",
    email: "priya@example.com",
    status: "Active",
  },
  {
    id: 2,
    name: "Anjali Patel",
    email: "anjali@example.com",
    status: "Active",
  },
  {
    id: 3,
    name: "Sneha Verma",
    email: "sneha@example.com",
    status: "Blocked",
  },
];

export const alerts: Alert[] = [
  {
    id: 1,
    location: "Ahmedabad",
    time: "2 mins ago",
    status: "Resolved",
  },
  {
    id: 2,
    location: "Surat",
    time: "10 mins ago",
    status: "Pending",
  },
  {
    id: 3,
    location: "Vadodara",
    time: "20 mins ago",
    status: "Resolved",
  },
];