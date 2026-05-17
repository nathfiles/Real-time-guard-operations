import type { Alert, Assignment, Guard, WebhookEvent } from "./types";

export const guards: Guard[] = [
  {
    id: "grd-101",
    name: "Amit Sharma",
    phone: "+91 98765 43210",
    location: "Noida Sector 62",
    status: "ON_DUTY",
    rating: 4.8,
    emergencyContact: "+91 98111 33445",
    documents: ["Aadhaar", "Police verification"],
    lastCheckIn: "08:02"
  },
  {
    id: "grd-102",
    name: "Ravi Kumar",
    phone: "+91 98989 22110",
    location: "Gurugram Cyber Hub",
    status: "AVAILABLE",
    rating: 4.6,
    emergencyContact: "+91 98122 00991",
    documents: ["Aadhaar", "PAN"]
  },
  {
    id: "grd-103",
    name: "Sandeep Yadav",
    phone: "+91 99102 88210",
    location: "Delhi Connaught Place",
    status: "ON_DUTY",
    rating: 4.9,
    emergencyContact: "+91 99771 44550",
    documents: ["Aadhaar", "Training certificate"],
    lastCheckIn: "07:56"
  },
  {
    id: "grd-104",
    name: "Imran Khan",
    phone: "+91 98180 33770",
    location: "Faridabad Industrial Area",
    status: "OFF_DUTY",
    rating: 4.4,
    emergencyContact: "+91 98910 44092",
    documents: ["Aadhaar", "Police verification"]
  }
];

export const assignments: Assignment[] = [
  {
    id: "job-2201",
    title: "Night Patrol - Logistics Park",
    location: "Noida Sector 62",
    supervisor: "Meera Singh",
    status: "ACTIVE",
    startTime: "20:00",
    endTime: "08:00",
    guards: ["Amit Sharma", "Harish Rawat", "Sandeep Yadav"]
  },
  {
    id: "job-2202",
    title: "Corporate Reception Security",
    location: "Gurugram Cyber Hub",
    supervisor: "Vikram Sethi",
    status: "ASSIGNED",
    startTime: "09:00",
    endTime: "18:00",
    guards: ["Ravi Kumar", "Naveen Malik"]
  },
  {
    id: "job-2203",
    title: "Mall Weekend Crowd Control",
    location: "Delhi Connaught Place",
    supervisor: "Anita Verma",
    status: "PENDING",
    startTime: "11:00",
    endTime: "23:00",
    guards: []
  }
];

export const alerts: Alert[] = [
  {
    id: "alt-1",
    title: "Guard missed geofence check",
    location: "Faridabad Industrial Area",
    severity: "HIGH",
    createdAt: "09:14",
    acknowledged: false
  },
  {
    id: "alt-2",
    title: "Biometric device offline",
    location: "Noida Sector 62",
    severity: "MEDIUM",
    createdAt: "08:41",
    acknowledged: false
  },
  {
    id: "alt-3",
    title: "Shift handover completed",
    location: "Gurugram Cyber Hub",
    severity: "LOW",
    createdAt: "08:05",
    acknowledged: true
  }
];

export const webhookEvents: WebhookEvent[] = [
  {
    id: "evt-901",
    source: "Biometric Device",
    type: "guard.checked_in",
    status: "PROCESSED",
    receivedAt: "08:02",
    attempts: 1
  },
  {
    id: "evt-902",
    source: "GPS Tracker",
    type: "guard.geofence_missed",
    status: "QUEUED",
    receivedAt: "09:14",
    attempts: 1
  },
  {
    id: "evt-903",
    source: "Alert System",
    type: "emergency.triggered",
    status: "FAILED",
    receivedAt: "07:49",
    attempts: 3
  }
];

export const dashboardStats = {
  activeJobs: assignments.filter((assignment) => assignment.status === "ACTIVE").length,
  pendingJobs: assignments.filter((assignment) => assignment.status === "PENDING").length,
  completedJobs: 18,
  availableGuards: guards.filter((guard) => guard.status === "AVAILABLE").length,
  attendanceRate: 92,
  openAlerts: alerts.filter((alert) => !alert.acknowledged).length
};
