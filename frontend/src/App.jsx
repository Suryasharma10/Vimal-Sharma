import { useEffect, useState } from "react";
import Header from "./components/layout/header";
import Footer from "./components/layout/footer";
import Hero from "./features/home/hero";
import { Experience } from "./pages/Experience";
import Profile from "./pages/Profile";
import Contact from "./pages/Contact";
import Materials from "./pages/Materials";
import Components from "./pages/Components";

const pageTitles = {
  "/projects": "Projects",
};

export default function App() {
  const [theme, setTheme] = useState(
    () => window.localStorage.getItem("theme") || "dark",
  );
  const path = window.location.pathname.replace(/\/+$/, "") || "/profile";
  const materialCategoryId = path.startsWith("/materials/")
    ? path.slice("/materials/".length).split("/")[0]
    : null;

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    document.body.classList.toggle("contact-route", path === "/contact");
    window.localStorage.setItem("theme", theme);
  }, [theme, path]);

  const page = materialCategoryId ? (
    <Components categoryId={materialCategoryId} />
  ) : (
    {
      "/": <Hero />,
      "/profile": <Profile />,
      "/experience": <Experience />,
      "/contact": <Contact />,
      "/materials": <Materials />,
    }[path] ?? (
      pageTitles[path] ? (
        <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold">{pageTitles[path]}</h1>
        </section>
      ) : (
        <Hero />
      )
    )
  );

  return (
    <div className="flex min-h-screen flex-col text-stone-900 dark:text-stone-100">
      <Header
        theme={theme}
        onToggleTheme={() =>
          setTheme((currentTheme) => currentTheme === "dark" ? "light" : "dark")
        }
      />
      <main className="flex-1">{page}</main>
      <Footer />
    </div>
  );
}
