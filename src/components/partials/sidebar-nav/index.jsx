import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  Activity,
  Anchor,
  ArrowUpDown,
  Bell,
  ChevronLeft,
  ChevronRight,
  Database,
  Droplets,
  Gauge,
  Layers3,
  LayoutDashboard,
  Monitor,
  MoreHorizontal,
  Settings,
  Ship,
  Thermometer,
  Video,
  Wind,
  Wrench
} from "lucide-react";
import { useSidebarStore } from "@/store/sidebar";
import { urls } from "@/url/url";

// Icon mapping for navigation items
const iconMap = {
  "INF Module": Monitor,
  "Telemetry Equipment Status": Activity,
  Database: Database,
  "Alarm List": Bell,
  "More Options": MoreHorizontal,
  Miscellaneous: Settings,
  CCTV: Video,
  "Machinery Overview": Wrench,
  "Azhimuth Thruster": Anchor,
  "Diesel Generator": Gauge,
  "PM System": Layers3,
  "Tank Guaging": Droplets,
  Bilge: Droplets,
  "Air Compressor": Wind,
  "Cooling System": Thermometer,
  "Jacking System": ArrowUpDown
};

const getIcon = title => {
  const Icon = iconMap[title] || LayoutDashboard;
  return Icon;
};

export function SidebarNav() {
  const { isExpanded, toggleExpanded } = useSidebarStore();
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const [activeParent, setActiveParent] = useState("");
  const [expandedSection, setExpandedSection] = useState("");

  const allNavItems = urls;

  // Determine active parent from pathname
  useEffect(() => {
    const currentPath = pathname.split("/")[1] || "";
    setActiveParent(currentPath);
    setExpandedSection(currentPath);
  }, [pathname]);

  const handleNavigate = item => {
    navigate(item.url);
    setActiveParent(item.url);
    setExpandedSection(item.url);
  };

  const handleSubNavigate = (parentUrl, subUrl) => {
    const fullPath = `/${parentUrl}/${subUrl}`;
    navigate(fullPath);
  };

  const toggleSection = url => {
    setExpandedSection(prev => (prev === url ? "" : url));
  };

  const currentSubUrl = pathname.split("/")[2] || "";

  return (
    <motion.aside
      initial={false}
      animate={{ width: isExpanded ? 220 : 56 }}
      transition={{ duration: 0.25, ease: "easeInOut" }}
      className="h-full flex flex-col bg-primary text-primary-foreground relative z-20 select-none"
      style={{ minWidth: isExpanded ? 220 : 56 }}
    >
      {/* Toggle Button */}
      <button
        onClick={toggleExpanded}
        className="absolute -right-3 top-3 z-30 w-6 h-6 rounded-full bg-primary text-primary-foreground shadow-lg flex items-center justify-center hover:bg-accent hover:text-accent-foreground transition-colors border border-accent/30"
        title={isExpanded ? "Collapse sidebar" : "Expand sidebar"}
      >
        {isExpanded ? <ChevronLeft size={14} /> : <ChevronRight size={14} />}
      </button>

      {/* Nav Items */}
      <nav className="flex-1 overflow-y-auto overflow-x-hidden py-2 scrollbar-thin">
        {allNavItems.map((item, index) => {
          const Icon = getIcon(item.title);
          const isActive = activeParent === item.url;
          const isExpSection = expandedSection === item.url;
          const hasSubs =
            item.sub &&
            item.sub.length > 0 &&
            item.sub[0]?.title !== "Sub title";

          return (
            <div key={index} className="mb-0.5">
              {/* Parent Item */}
              <motion.button
                onClick={() => {
                  handleNavigate(item);
                  if (hasSubs && isExpanded) {
                    toggleSection(item.url);
                  }
                }}
                className={`
                  w-full flex items-center gap-3 px-3 py-2.5 text-xs font-medium transition-all duration-200 relative group
                  ${
                    isActive
                      ? "bg-accent/20 text-primary-foreground border-l-2 border-accent"
                      : "hover:bg-accent/10 border-l-2 border-transparent"
                  }
                `}
                whileTap={{ scale: 0.97 }}
                title={!isExpanded ? item.title : undefined}
              >
                <Icon
                  size={18}
                  className={`flex-shrink-0 transition-colors ${
                    isActive
                      ? "text-accent"
                      : "text-primary-foreground/70 group-hover:text-primary-foreground"
                  }`}
                />

                <AnimatePresence>
                  {isExpanded && (
                    <motion.span
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -10 }}
                      transition={{ duration: 0.15 }}
                      className="whitespace-nowrap overflow-hidden text-left flex-1"
                    >
                      {item.title}
                    </motion.span>
                  )}
                </AnimatePresence>

                {/* Sub-indicator chevron */}
                {isExpanded && hasSubs && (
                  <motion.div
                    animate={{ rotate: isExpSection ? 90 : 0 }}
                    transition={{ duration: 0.2 }}
                    className="flex-shrink-0"
                  >
                    <ChevronRight
                      size={12}
                      className="text-primary-foreground/50"
                    />
                  </motion.div>
                )}

                {/* Tooltip when collapsed */}
                {!isExpanded && (
                  <div className="absolute left-14 bg-primary text-primary-foreground text-xs px-2.5 py-1.5 rounded shadow-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-50 border border-accent/20">
                    {item.title}
                  </div>
                )}
              </motion.button>

              {/* Sub Items */}
              <AnimatePresence>
                {isExpanded && isExpSection && hasSubs && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    {item.sub.map((subItem, subIndex) => {
                      const subIsActive =
                        isActive &&
                        (subItem.url === ""
                          ? currentSubUrl === ""
                          : currentSubUrl === subItem.url);
                      const SubIcon = getIcon(subItem.title);

                      return (
                        <motion.button
                          key={subIndex}
                          onClick={() =>
                            handleSubNavigate(item.url, subItem.url)
                          }
                          className={`
                            w-full flex items-center gap-2.5 pl-8 pr-3 py-2 text-[11px] transition-all duration-200 relative
                            ${
                              subIsActive
                                ? "bg-accent/15 text-primary-foreground font-semibold"
                                : "text-primary-foreground/60 hover:text-primary-foreground hover:bg-accent/8"
                            }
                          `}
                          whileTap={{ scale: 0.97 }}
                        >
                          <SubIcon
                            size={14}
                            className={`flex-shrink-0 ${
                              subIsActive ? "text-accent" : ""
                            }`}
                          />
                          <span className="whitespace-nowrap overflow-hidden text-left">
                            {subItem.title}
                          </span>
                          {subIsActive && (
                            <motion.div
                              layoutId="sub-indicator"
                              className="absolute left-5 w-1 h-1 rounded-full bg-accent"
                            />
                          )}
                        </motion.button>
                      );
                    })}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="border-t border-accent/20 p-2">
        <AnimatePresence>
          {isExpanded ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-center"
            >
              <p className="text-[10px] text-primary-foreground/40">
                &copy; {new Date().getFullYear()} Mari Apps
              </p>
              <p className="text-[10px] font-semibold text-primary-foreground/50">
                AMS V0.3
              </p>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex justify-center"
            >
              <Ship size={16} className="text-primary-foreground/30" />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.aside>
  );
}
