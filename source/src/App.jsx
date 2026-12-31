import { useEffect, useRef, useState } from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import Layout from "./components/Layout.jsx";
import Home from "./pages/Home.jsx";
import Collection from "./pages/Collection.jsx";
import Product from "./pages/Product.jsx";
import Wishlist from "./pages/Wishlist.jsx";
import Checkout from "./pages/Checkout.jsx";
import StaticPage from "./pages/StaticPage.jsx";
import Admin from "./pages/Admin.jsx";
import { staticContent } from "./pages/staticContent.js";

function ScrollManager() {
  const location = useLocation();
  const route = location.pathname + location.search;
  const prevRoute = useRef(route);
  useEffect(function () {
    if (route !== prevRoute.current) {
      prevRoute.current = route;
      return;
    }
    if (location.hash) {
      const target = document.querySelector(location.hash);
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      }
    }
  }, [location, route]);
  return null;
}

function AnimatedRoutes() {
  const location = useLocation();
  const route = location.pathname + location.search;
  const [shown, setShown] = useState(function () {
    return { route: route, location: location, phase: "in" };
  });

  useEffect(function () {
    if (route === shown.route) return undefined;
    setShown(function (prev) {
      return { route: prev.route, location: prev.location, phase: "out" };
    });
    const timer = setTimeout(function () {
      window.scrollTo(0, 0);
      if (location.hash) {
        const target = document.querySelector(location.hash);
        if (target) target.scrollIntoView();
      }
      setShown({ route: route, location: location, phase: "in" });
    }, 200);
    return function () { clearTimeout(timer); };
  }, [route, location, shown.route]);

  return (
    <div className={"page-transition page-transition--" + shown.phase} key={shown.route}>
      <Routes location={shown.location}>
        <Route path="/" element={<Home />} />
        <Route path="/collection" element={<Collection />} />
        <Route path="/product" element={<Product />} />
        <Route path="/wishlist" element={<Wishlist />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/about" element={<StaticPage html={staticContent.about} showMap />} />
        <Route path="/contact" element={<StaticPage html={staticContent.contact} showMap />} />
        <Route path="/journal" element={<StaticPage html={staticContent.journal} />} />
        <Route path="/journal/pashmina" element={<StaticPage html={staticContent.journalPashmina} />} />
        <Route path="/journal/carpets" element={<StaticPage html={staticContent.journalCarpets} />} />
        <Route path="/faq" element={<StaticPage html={staticContent.faq} />} />
        <Route path="/care" element={<StaticPage html={staticContent.care} />} />
        <Route path="/shipping" element={<StaticPage html={staticContent.shipping} />} />
        <Route path="/terms" element={<StaticPage html={staticContent.terms} />} />
        <Route path="/privacy" element={<StaticPage html={staticContent.privacy} />} />
        <Route path="/order" element={<StaticPage html={staticContent.order} />} />
        <Route path="/process" element={<StaticPage html={staticContent.process} />} />
        <Route path="/credits" element={<StaticPage html={staticContent.credits} />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
}

export default function App() {
  return (
    <Layout>
      <ScrollManager />
      <AnimatedRoutes />
    </Layout>
  );
}
