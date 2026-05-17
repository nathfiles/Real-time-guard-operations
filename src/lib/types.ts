export type Role = "SUPER_ADMIN" | "ADMIN" | "OPERATIONS" | "SUPERVISOR" | "GUARD";

export type GuardStatus = "AVAILABLE" | "ON_DUTY" | "OFF_DUTY" | "INACTIVE";
export type JobStatus = "PENDING" | "ASSIGNED" | "ACTIVE" | "COMPLETED" | "CANCELLED";
export type AlertSeverity = "LOW" | "MEDIUM" | "HIGH" | "CRITICAL";

export type Guard = {
  id: string;
  name: string;
  phone: string;
  location: string;
  status: GuardStatus;
  rating: number;
  emergencyContact: string;
  documents: string[];
  lastCheckIn?: string;
};

export type Assignment = {
  id: string;
  title: string;
  location: string;
  supervisor: string;
  status: JobStatus;
  startTime: string;
  endTime: string;
  guards: string[];
};

export type Alert = {
  id: string;
  title: string;
  location: string;
  severity: AlertSeverity;
  createdAt: string;
  acknowledged: boolean;
};

export type WebhookEvent = {
  id: string;
  source: string;
  type: string;
  status: "PROCESSED" | "QUEUED" | "FAILED";
  receivedAt: string;
  attempts: number;
};
