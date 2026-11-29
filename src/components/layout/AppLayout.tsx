import { Outlet, useNavigate } from "react-router-dom";
import BranchedMenu from "../navigation/BranchedMenu";

function AppLayout() {
  const navigate = useNavigate();

  const handleNavigation = (value: string) => {
    if (
      ["first-year", "second-year", "third-year", "fourth-year"].includes(value)
    ) {
      navigate(`/journey/${value}`);
      return;
    }

    if (value.startsWith("ojt-") || value === "final-reflection") {
      navigate(`/ojt/${value}`);
      return;
    }

    if (value === "about" || value === "contact") {
      navigate(`/${value}`);
    }
  };

  return (
    <div className="min-h-screen bg-[#080d18] text-gray-200 md:flex">
      <aside className="border-b border-white/10 bg-[#0b1220] px-6 py-8 md:sticky md:top-0 md:h-screen md:w-72 md:shrink-0 md:border-b-0 md:border-r">
        <div className="mb-10">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-cyan-400">
            Personal Journal
          </p>

          <h1 className="mt-3 text-2xl font-bold tracking-tight text-white">
            My Journey<span className="text-cyan-400">.</span>
          </h1>

          <p className="mt-2 text-sm leading-relaxed text-gray-400">
            My story as a Computer Science student.
          </p>
        </div>

        <BranchedMenu
          onSelect={handleNavigation}
          color="#e5e7eb"
          accentColor="#22d3ee"
          lineColor="#334155"
          width={240}
        />
      </aside>

      <main className="min-w-0 flex-1 px-6 py-10 sm:px-10 lg:px-16">
        <div className="mx-auto w-full max-w-5xl">
          <Outlet />
        </div>
      </main>
    </div>
  );
}

export default AppLayout;
