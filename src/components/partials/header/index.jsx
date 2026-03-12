import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { Menu } from "lucide-react";
import { useSidebarStore } from "@/store/sidebar";
import { urls } from "@/url/url";
import { AlertNotificationMenu } from "./alert-notification";

export function Header() {
  const { toggleExpanded } = useSidebarStore();
  const { pathname } = useLocation();
  const [pageTitle, setPageTitle] = useState("");

  useEffect(() => {
    const currentPath = pathname.split("/")[1] || "";
    const currentItem = urls.find(item => item.url === currentPath);
    if (currentItem) {
      const subPath = pathname.split("/")[2] || "";
      const subItem = currentItem.sub?.find(s => s.url === subPath);
      if (subItem && subPath) {
        setPageTitle(`${currentItem.title} / ${subItem.title}`);
      } else {
        setPageTitle(currentItem.title);
      }
    } else {
      setPageTitle("Dashboard");
    }
  }, [pathname]);

  return (
    <header className="w-full z-10 flex items-center shadow-[0_0_5px_1px_rgba(0,0,0,0.3)] bg-accent h-[46px]">
      {/* Left: Menu toggle + Breadcrumb */}
      <div className="flex-1 flex items-center gap-2 px-3 h-full">
        <button
          onClick={toggleExpanded}
          className="p-1.5 rounded hover:bg-muted transition-colors"
          title="Toggle sidebar"
        >
          <Menu size={18} className="text-foreground/70" />
        </button>

        <div className="flex items-center gap-2">
          <img
            src="/apple-touch-icon.png"
            alt="Mari Apps Logo"
            className="h-7 w-7 object-contain"
          />
          <div className="h-5 w-px bg-border" />
          <span className="text-xs font-semibold text-foreground/80 tracking-wide uppercase">
            {pageTitle}
          </span>
        </div>
      </div>

      {/* Center: Alerts */}
      <div className="flex items-center justify-center h-full">
        <AlertNotificationMenu />
      </div>

      {/* Right: Spacer to balance the layout */}
      <div className="flex-1" />
    </header>
  );
}
