// Shared API interfaces for type safety between client and server

export interface DemoResponse {
  message: string;
  timestamp: string;
  status: "success" | "error";
}

export interface PingResponse {
  message: string;
}

// Student Performance Dashboard specific types
export interface Student {
  id: string;
  name: string;
  attendance: number;
  homeworkCompletion: number;
  subjectMarks: {
    math: number;
    science: number;
    socialStudies: number;
    english: number;
  };
  riskLevel: "low" | "medium" | "high";
}

export interface DashboardData {
  students: Student[];
  totalStudents: number;
  averageAttendance: number;
  riskDistribution: {
    low: number;
    medium: number;
    high: number;
  };
}