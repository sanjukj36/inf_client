import "./App.css";
import { Toaster } from "react-hot-toast";
import { Navigate, Route, Routes } from "react-router-dom";
import { Header } from "@/components/partials/header";
import { SidebarNav } from "@/components/partials/sidebar-nav";
import { TooltipProvider } from "@/components/ui/tooltip";
import { urls } from "@/url/url";
import { AlarmHistoricalProvider } from "./context/alarm-historical-context";

function App() {
  return (
    <div className="w-full h-screen overflow-hidden bg-background flex flex-col">
      <TooltipProvider delayDuration={0}>
        <AlarmHistoricalProvider>
          <Header />
          <div className="flex flex-1 overflow-hidden">
            <SidebarNav />
            <main className="flex-1 overflow-auto">
              <Routes>
                {/* Redirect root "/" to "/inf-module" */}
                <Route
                  path="/"
                  element={<Navigate to="/inf-module" replace />}
                />
                {urls.map((item, key) => (
                  <Route key={key} path={item?.url} element={item?.element}>
                    {item?.sub?.map((subItem, subKey) => (
                      <Route
                        key={subKey}
                        path={subItem?.url}
                        element={subItem?.element}
                      />
                    ))}
                  </Route>
                ))}
                {/* Catch-all: redirect any unmatched path to "/inf-module" */}
                <Route
                  path="*"
                  element={<Navigate to="/inf-module" replace />}
                />
              </Routes>
            </main>
          </div>
          <Toaster position="bottom-right" reverseOrder={false} />
        </AlarmHistoricalProvider>
      </TooltipProvider>
    </div>
  );
}

export default App;
