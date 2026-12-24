import { BrowserRouter, Routes, Route, Navigate } from "react-router";
import { AuthProvider, useAuth } from "./AuthContext";
import AdminRoute from "./components/AdminRoute";
import GuestRoute from "./components/GuestRoute";
import Layout from "./templates/Layout";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import BreedGroups from "./pages/breedGroups";
import CreateBreedGroup from "./pages/breedGroups/create";
import EditBreedGroup from "./pages/breedGroups/edit";
import BreedSections from "./pages/breedSections";
import CreateBreedSection from "./pages/breedSections/create";
import EditBreedSection from "./pages/breedSections/edit";

function AppContent() {
  const { loading, error } = useAuth();

  if (loading) {
    return <div className="flex min-h-screen items-center justify-center">Vérification de la session...</div>;
  }

  if (error) {
    return <div role="alert" className="flex min-h-screen items-center justify-center text-red-700">{error}</div>;
  }

  return (
    <Routes>
      <Route element={<GuestRoute />}>
        <Route path="/login" element={<Login />} />
      </Route>

      <Route element={<AdminRoute />}>
        <Route element={<Layout />}>
          <Route index element={<Dashboard />} />

          <Route path="/breed-groups" element={<BreedGroups />} />
          <Route path="/breed-groups/create" element={<CreateBreedGroup />} />
          <Route path="/breed-groups/edit/:id" element={<EditBreedGroup />} />

          <Route path="/breed-sections" element={<BreedSections />} />
          <Route path="/breed-sections/create" element={<CreateBreedSection />} />
          <Route path="/breed-sections/edit/:id" element={<EditBreedSection />} />
        </Route>
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </BrowserRouter>
  );
}
