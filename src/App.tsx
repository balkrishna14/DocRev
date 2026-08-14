import { AppLayout } from "@/components/layout/AppLayout";
import { DoctorsPage } from "@/features/doctors/DoctorsPage";
import { DoctorDetailsPage } from "@/features/doctor-details/DoctorDetailsPage";
import { DoctorReviewsPage } from "@/features/reviews/DoctorReviewsPage";
import { AiAssistantPage } from "@/features/assistant/AiAssistantPage";
import { AuthPage } from "@/features/auth/AuthPage";
import { UserDashboardPage } from "@/features/dashboard/UserDashboardPage";
import { AdminDashboardPage } from "@/features/admin/AdminDashboardPage";
import { LandingPage } from "@/features/landing/LandingPage";
import { NotFoundPage } from "@/features/NotFound/NotFoundPage";
import { AuthProvider } from "@/context/AuthContext";
import { ToastProvider } from "@/components/ui/toast";
import { BrowserRouter, Route, Routes } from "react-router-dom";

export function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <ToastProvider>
          <Routes>
            <Route path="/auth/:mode" element={<AuthPage />} />
            <Route element={<AppLayout />}>
              <Route path="/" element={<LandingPage />} />
              <Route path="/doctors" element={<DoctorsPage />} />
              <Route path="/doctors/:doctorId" element={<DoctorDetailsPage />} />
              <Route
                path="/doctors/:doctorId/reviews"
                element={<DoctorReviewsPage />}
              />
              <Route path="/ai-assistant" element={<AiAssistantPage />} />
              <Route path="/dashboard" element={<UserDashboardPage />} />
              <Route path="/admin" element={<AdminDashboardPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Route>
          </Routes>
        </ToastProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}
