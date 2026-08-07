import "./App.css";
import { RouterProvider, createBrowserRouter } from "react-router-dom";

import { MainLayuot } from "./layout/MainLayuot";
import HeroSection from "./pages/student/HeroSection";
import Login from "./pages/Login";
import { Courses } from "./pages/student/Courses";
// import Dashboard from "./pages/dashboard"; // Baad me use karenge

const appRouter = createBrowserRouter([
  {
    path: "/",
    element: <MainLayuot />,
    children: [
      {
        index: true,
        element: (
          <>
            <HeroSection />
            <Courses/>
          </>
        ),
      },
      {
        path: "login",
        element: <Login />,
      },
      // {
      //   path: "dashboard",
      //   element: <Dashboard />,
      // },
    ],
  },
]);

function App() {
  return <RouterProvider router={appRouter} />;
}

export default App;