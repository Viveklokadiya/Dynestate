import { Navigate, RouterProvider, createBrowserRouter } from "react-router-dom";
import AppShell from "./components/AppShell.jsx";
import BookSiteVisitPage from "./pages/BookSiteVisitPage.jsx";
import DashboardPage from "./pages/DashboardPage.jsx";
import InvoiceDetailPage from "./pages/InvoiceDetailPage.jsx";
import InvoicesPage from "./pages/InvoicesPage.jsx";
import LoginPage from "./pages/LoginPage.jsx";
import MySiteVisitsPage from "./pages/MySiteVisitsPage.jsx";
import ProfilePage from "./pages/ProfilePage.jsx";
import PropertyDetailsPage from "./pages/PropertyDetailsPage.jsx";
import PropertyListingsPage from "./pages/PropertyListingsPage.jsx";
import RegisterPage from "./pages/RegisterPage.jsx";

const router = createBrowserRouter([
  {
    path: "/login",
    element: <LoginPage />
  },
  {
    path: "/register",
    element: <RegisterPage />
  },
  {
    path: "/",
    element: <AppShell />,
    children: [
      { index: true, element: <Navigate to="/dashboard" replace /> },
      { path: "/dashboard", element: <DashboardPage /> },
      { path: "/properties", element: <PropertyListingsPage /> },
      { path: "/properties/:id", element: <PropertyDetailsPage /> },
      { path: "/site-visits", element: <MySiteVisitsPage /> },
      { path: "/site-visits/book", element: <BookSiteVisitPage /> },
      { path: "/invoices", element: <InvoicesPage /> },
      { path: "/invoices/:dealId", element: <InvoiceDetailPage /> },
      { path: "/profile", element: <ProfilePage /> }
    ]
  }
]);

export default function App() {
  return <RouterProvider router={router} />;
}
