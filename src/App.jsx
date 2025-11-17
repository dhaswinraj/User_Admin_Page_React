import { Routes, Route } from "react-router-dom";
import Login from "./Components/Login";
import UserPage from "./Components/UserPage";
import AdminPage from "./Components/AdminPage";

export default function App() {
  return (
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/user" element={<UserPage />} />
        <Route path="/admin" element={<AdminPage />} />
      </Routes>
  );
}