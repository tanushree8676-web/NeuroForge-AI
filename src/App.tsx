import { BrowserRouter, Routes, Route } from "react-router-dom";
import LandingPage from "./components/LandingPage";
import ChatPage from "./components/ChatPage";
import Dashboard from "./components/Dashboard";
import Studio from "./components/Studio";
import CodeEngine from "./components/CodeEngine";
import LoginPage from "./components/LoginPage";
import SignupPage from "./components/SignupPage";
import { AuthProvider } from "./lib/AuthContext";
import { ROUTES } from "./constants";

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path={ROUTES.LANDING} element={<LandingPage />} />
          <Route path={ROUTES.CHAT} element={<ChatPage />} />
          <Route path={ROUTES.DASHBOARD} element={<Dashboard />} />
          <Route path={ROUTES.STUDIO} element={<Studio />} />
          <Route path={ROUTES.CODE} element={<CodeEngine />} />
          <Route path={ROUTES.LOGIN} element={<LoginPage />} />
          <Route path={ROUTES.SIGNUP} element={<SignupPage />} />
          <Route path="*" element={<div className="p-20 text-center text-4xl text-white">404 - Neural Path Not Found</div>} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
