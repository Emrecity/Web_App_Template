import { useState } from "react";
import { Outlet, NavLink } from "react-router-dom";
import { routes } from "../../utils/routes";

const Dashboard = () => {
  const [showSideBar, setShowSideBar] = useState<boolean>(false);
  const [showSubNav, setShowSubNav] = useState<boolean>(false);
  const [activeNav, setActiveNav] = useState(routes.dashboard);
  const [darktheme, setDarkTheme] = useState<boolean>(false);

  return (
    <div
      className={`gap-5 max-w-svw dark:bg-slate-900 bg-gray-200 ${darktheme ? "dark" : ""}`}
    >
      <div className="flex gap-x-3">
        {showSideBar && (
          <section className="fixed flex flex-col justify-between w-[55svw] sm:w-52 sm:relative min-h-svh dark:bg-slate-700 bg-slate-50 rounded-xl z-20 sm:z-0 p-10 border border-sky-400 ">
            <div className="flex flex-col gap-4">
              <div className="flex justify-between gap-x-4 place-items-center">
                <h4 className="text-header">Gloome</h4>
                <h5
                  className="text-red-400 hover:cursor-pointer"
                  onClick={() => setShowSideBar(!showSideBar)}
                >
                  X
                </h5>
              </div>
              <p className="border-y border-amber-300 dark:border-[#0966BD] text-amber-400 dark:text-[#0966BD]">
                Branch Name
              </p>
            </div>
            <aside className="flex flex-col gap-y-3 text-primary">
              <NavLink
                to={routes.dashboard}
                onClick={() => setActiveNav(routes.dashboard)}
                className={`${activeNav == routes.dashboard && "text-normal animate-bounce"}`}
              >
                Dashboard
              </NavLink>
              <NavLink
                to={routes.company_branch}
                onClick={() => setActiveNav(routes.company_branch)}
                className={`${activeNav == routes.company_branch && "text-normal  animate-bounce"}`}
              >
                Branch
              </NavLink>
              <NavLink
                to={routes.customer}
                onClick={() => setActiveNav(routes.customer)}
                className={`${activeNav == routes.customer && "text-normal  animate-bounce"}`}
              >
                Customer
              </NavLink>
              <NavLink
                to={routes.order}
                onClick={() => setActiveNav(routes.order)}
                className={`${activeNav == routes.order && "text-normal animate-bounce"}`}
              >
                Order
              </NavLink>
              <NavLink
                to={routes.employee}
                onClick={() => setActiveNav(routes.employee)}
                className={`${activeNav == routes.employee && "text-normal animate-bounce"}`}
              >
                Employee
              </NavLink>
              <NavLink
                to={routes.message}
                onClick={() => setActiveNav(routes.message)}
                className={`${activeNav == routes.message && "text-normal animate-bounce"}`}
              >
                Message
              </NavLink>
            </aside>
            <aside className="flex flex-col gap-y-3 text-primary">
              <NavLink to={routes.dashboard}>Account</NavLink>
              <NavLink to={routes.customer}>Settings</NavLink>
              <NavLink to={routes.home}>log out</NavLink>
            </aside>
          </section>
        )}
        <section className="flex flex-col flex-1 p-5">
          <nav className="flex justify-between px-2 dark:bg-slate-700 bg-slate-50 h-16 place-items-center align-middle rounded-md border border-sky-400 text-primary">
            <h4
              className="hidden text-subhead sm:block hover:cursor-pointer"
              onClick={() => setShowSideBar(!showSideBar)}
            >
              <img src="/logo.png" alt="logo" width={120} />
            </h4>
            <button
              className="sm:hidden"
              onClick={() => setShowSideBar(!showSideBar)}
            >
              B
            </button>
            <div className="flex gap-2 relative">
              <h3>Name</h3>
              <button
                className="hover:cursor-pointer"
                onClick={() => setShowSubNav(!showSubNav)}
              >
                Profile
              </button>
              {showSubNav && (
                <aside className="absolute w-1/2 flex flex-col top-12 left-10 dark:bg-slate-700 bg-slate-50 rounded-md p-2 border border-sky-400 z-10">
                  <NavLink to="#">Hello</NavLink>
                  <NavLink to="#" className="border-y">
                    Hello
                  </NavLink>
                  <NavLink to="#">Hello</NavLink>
                </aside>
              )}
              <button
                onClick={() => {
                  setDarkTheme(!darktheme);
                }}
              >
                {darktheme ? "dark" : "light"}
              </button>
            </div>
          </nav>
          <main className="mt-5">
            <Outlet context={[darktheme]} />
          </main>
        </section>
      </div>
    </div>
  );
};

export default Dashboard;
