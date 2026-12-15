import { Routes, Route } from "react-router"

import Home from "../pages/Home"
import HowItWorks from "../pages/HowItWorks"
import ForClinicians from "../pages/ForClinicians"
import Resources from "../pages/Resources/Resources"
import NotFound from "../pages/NotFound"
import UploadPage from "../pages/UploadPage/UploadPage"
import Reports from "../pages/Reports/Reports"
import Overview from "../pages/Overview/Overview"
import SignIn from "../pages/SignIn/SignIn"
import ProcessingPage from "../pages/ProcessingPage/ProcessingPage"

import ProtectedRoute from "./ProtectedRoute"

const AppRouter = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/how-it-works" element={<HowItWorks />} />
      <Route path="/for-clinicians" element={<ForClinicians />} />
      <Route path="/sign-in" element={<SignIn />} />

      <Route element={<ProtectedRoute />}>
        <Route path="/analysis" element={<UploadPage />} />

        <Route path="/analysis/processing" element={<ProcessingPage />} />

        <Route path="/reports" element={<Reports />} />
        <Route path="/overview" element={<Overview />} />
        <Route path="/resources" element={<Resources />} />
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}

export default AppRouter