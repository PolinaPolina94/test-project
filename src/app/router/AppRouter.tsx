import AddressPage from "@pages/address/ui/AddressPage";
import LoanPage from "@pages/loan/ui/LoanPage";
import PersonPage from "@pages/person/ui/Person";
import { HashRouter, Navigate, Route, Routes } from "react-router-dom";
import NotFoundPage from "@pages/not-found/ui/NotFoundPage";

const AppRouter = () => (
  // Not used BrowserRouter - only for deploy on github-pages
  <HashRouter>
    <Routes>
      <Route path="/" element={<Navigate to={"/personal-info"} />} />

      <Route path="/personal-info" element={<PersonPage />} />

      <Route path="/address" element={<AddressPage />} />

      <Route path="/loan" element={<LoanPage />} />

      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  </HashRouter>
);

export default AppRouter;
