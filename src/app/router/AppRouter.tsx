import AddressPage from "@pages/address/ui/AddressPage";
import LoanPage from "@pages/loan/ui/LoanPage";
import PersonPage from "@pages/person/ui/Person";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import NotFoundPage from "@pages/not-found/ui/NotFoundPage";

const AppRouter = () => (
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<Navigate to={"/personal-info"} />} />

      <Route path="/personal-info" element={<PersonPage />} />

      <Route path="/address" element={<AddressPage />} />

      <Route path="/loan" element={<LoanPage />} />

      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  </BrowserRouter>
);

export default AppRouter;
