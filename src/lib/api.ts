const PRODUCTION_API_URL = "https://docrev-zhde.onrender.com/api";
const LOCAL_API_URL = "http://localhost:5000/api";

const getBaseUrl = () => {
  if (import.meta.env.VITE_API_URL) {
    return import.meta.env.VITE_API_URL;
  }
  if (typeof window !== "undefined") {
    const hostname = window.location.hostname;
    if (hostname === "localhost" || hostname === "127.0.0.1") {
      return LOCAL_API_URL;
    }
  }
  return PRODUCTION_API_URL;
};

const BASE_URL = getBaseUrl();

export type UserProfile = {
  id: string;
  name: string;
  email: string;
  role: "user" | "admin";
  initials?: string;
  firstName?: string;
};

export type Doctor = {
  _id: string;
  slug: string;
  initials: string;
  name: string;
  specialty: string;
  experience: string;
  rating: number;
  reviewCount: number;
  location: string;
  distance: string;
  nextAvailability: string;
  languages: string[];
  verified: boolean;
  color: string;
  practice: string;
  bio: string;
  expertise: string[];
  education: string[];
  reviewSummary: string;
  slots: string[];
  createdAt?: string;
};

export type Review = {
  _id: string;
  rating: number;
  text: string;
  title: string;
  anonymous: boolean;
  visitType: string;
  tags: string[];
  createdAt: string;
  author: string;
  initials: string;
  userId?: string | { _id: string; name: string };
  doctorId?: string | Doctor;
  moderated?: boolean;
};

export type Appointment = {
  _id: string;
  date: string;
  time: string;
  location: string;
  status: "confirmed" | "cancelled";
  doctorId: Doctor;
  createdAt?: string;
};

type ApiResponse<T> = { success: boolean; data: T; message?: string };

export const auth = {
  get token() {
    return localStorage.getItem("docrev_token");
  },
  set token(value: string | null) {
    value
      ? localStorage.setItem("docrev_token", value)
      : localStorage.removeItem("docrev_token");
  },
};

export async function api<T>(
  path: string,
  options: RequestInit = {},
): Promise<T> {
  // Attach the current session token consistently for every protected API call.
  const response = await fetch(`${BASE_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(auth.token ? { Authorization: `Bearer ${auth.token}` } : {}),
      ...options.headers,
    },
  });
  const payload = (await response.json()) as ApiResponse<T>;
  // Backend errors share one response envelope; surface its message to callers.
  if (!response.ok || !payload.success)
    throw new Error(payload.message || "Something went wrong");
  return payload.data;
}

export const authApi = {
  me: () => api<{ user: UserProfile }>("/auth/me"),
  login: (body: object) =>
    api<{ user: UserProfile; token: string }>("/auth/login", {
      method: "POST",
      body: JSON.stringify(body),
    }),
  signup: (body: object) =>
    api<{ user: UserProfile; token: string }>("/auth/signup", {
      method: "POST",
      body: JSON.stringify(body),
    }),
};

export const doctorApi = {
  list: (query = "") => api<Doctor[]>(`/doctors${query}`),
  get: (id: string) => api<Doctor>(`/doctors/${id}`),
  reviews: (id: string) => api<Review[]>(`/doctors/${id}/reviews`),
  createReview: (id: string, body: object) =>
    api<Review>(`/doctors/${id}/reviews`, {
      method: "POST",
      body: JSON.stringify(body),
    }),
};

export const reviewApi = {
  list: () => api<Review[]>("/reviews"),
};

export const appointmentApi = {
  create: (body: { doctorId: string; date: string; time: string; location: string }) =>
    api<Appointment>("/appointments", { method: "POST", body: JSON.stringify(body) }),
  list: () => api<Appointment[]>("/appointments"),
  cancel: (id: string) =>
    api<null>(`/appointments/${id}`, { method: "DELETE" }),
};

export const userApi = {
  savedDoctors: () => api<Doctor[]>("/users/saved-doctors"),
  saveDoctor: (doctorId: string) =>
    api<Doctor[]>(`/users/saved-doctors/${doctorId}`, { method: "POST" }),
  unsaveDoctor: (doctorId: string) =>
    api<Doctor[]>(`/users/saved-doctors/${doctorId}`, { method: "DELETE" }),
};

export const adminApi = {
  statistics: () =>
    api<{
      metrics: {
        doctors: number;
        reviews: number;
        users: number;
        unverified: number;
        unmoderated: number;
      };
      pendingDoctors: Doctor[];
      recentReviews: Review[];
    }>("/admin/statistics"),
  verifyDoctor: (id: string) =>
    api<Doctor>(`/admin/doctors/${id}/verify`, { method: "PUT" }),
  moderateReview: (id: string) =>
    api<Review>(`/admin/reviews/${id}/moderate`, { method: "PUT" }),
  deleteReview: (id: string) =>
    api<null>(`/admin/reviews/${id}`, { method: "DELETE" }),
};
