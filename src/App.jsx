import { Routes, Route } from "react-router-dom";
import HomePage from "./components/HomePage";
import MultiStepForm from "./components/MultiStepForm";
import AdminPage from "./components/AdminPage";

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/form" element={<MultiStepForm />} />
      <Route path="/form/admin" element={<AdminPage />} />
    </Routes>
  );
}

export default App;
