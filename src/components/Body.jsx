import { useEffect, useState } from "react";
import { createBrowserRouter, Outlet, RouterProvider, useLocation } from "react-router-dom";
import Home from "./Home";
import About from "./About";
import Events from "./Events";
import Achievements from "./Achievements";
import Team from "./Team";
import Newsletters from "./Newsletters";
import Contact from "./Contact";
import Header from "./Header";
import Footer from "./Footer";
import { DrawerProvider } from "../context/DrawerContext";
import { CustomCursor, Preloader, useRevealObserver } from "./ui/MotionPrimitives";
import MascotGuide from "./ui/MascotGuide";

const Layout = () => {
  const { pathname } = useLocation();
  const [ready, setReady] = useState(false);
  const [curtainPhase, setCurtainPhase] = useState("");

  useRevealObserver(`${pathname}-${ready}`);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
    setCurtainPhase("out");
    const t = setTimeout(() => setCurtainPhase(""), 650);
    return () => clearTimeout(t);
  }, [pathname]);

  useEffect(() => {
    if (ready) {
      document.body.classList.add("ready");
    }
  }, [ready]);

  return (
    <DrawerProvider>
      <div id="top" className={ready ? "ready" : ""}>
        <Preloader onReady={() => setReady(true)} />
        <div className={`curtain${curtainPhase ? ` ${curtainPhase}` : ""}`} aria-hidden="true">
          <i />
          <i />
          <i />
          <i />
          <i />
        </div>
        <CustomCursor />
        <Header />
        <main>
          <Outlet />
        </main>
        <Footer />
        <MascotGuide />
      </div>
    </DrawerProvider>
  );
};

const appRouter = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: "about", element: <About /> },
      { path: "events", element: <Events /> },
      { path: "achievements", element: <Achievements /> },
      { path: "team", element: <Team /> },
      { path: "newsletters", element: <Newsletters /> },
      { path: "contact", element: <Contact /> },
    ],
  },
]);

const Body = () => <RouterProvider router={appRouter} />;

export default Body;
