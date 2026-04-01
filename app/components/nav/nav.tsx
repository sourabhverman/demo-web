import { useState, useRef, useEffect } from "react";
import { Compass, Lightbulb, Cpu, Bell, User, Settings, LogOut, ChevronDown } from "lucide-react";
import type { View } from "~/hooks/use-pwb-state";
import styles from "./nav.module.css";

interface NavProps {
  activeView: View;
  onViewChange: (view: View) => void;
  onBrandClick: () => void;
}

const NAV_ITEMS: { id: View; label: string; icon: React.ReactNode }[] = [
  { id: "discovery", label: "Discovery", icon: <Compass size={14} /> },
  { id: "ideas", label: "Ideas", icon: <Lightbulb size={14} /> },
  { id: "studio", label: "AI Studio", icon: <Cpu size={14} /> },
];

export function Nav({ activeView, onViewChange, onBrandClick }: NavProps) {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <nav className={styles.nav}>
      <div className={styles.inner}>
        {/* Brand */}
        <button className={styles.brand} onClick={onBrandClick}>
          <div className={styles.brandLogo}>
            <span className={styles.brandLogoText}>P</span>
          </div>
          <span className={styles.brandName}>PWB</span>
        </button>

        {/* Center Nav */}
        <div className={styles.center}>
          <div className={styles.pillGroup}>
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                className={`${styles.pillBtn} ${activeView === item.id ? styles.active : ""}`}
                onClick={() => onViewChange(item.id)}
              >
                {item.icon}
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className={styles.actions}>
          <button className={styles.notifBtn} aria-label="Notifications">
            <Bell size={17} />
          </button>

          <div className={styles.profileWrapper} ref={dropdownRef}>
            <button className={styles.profileBtn} onClick={() => setDropdownOpen((o) => !o)}>
              <span className={styles.profileName}>Alex M.</span>
              <div className={styles.avatar}>AM</div>
              <ChevronDown size={13} style={{ color: "var(--color-text-muted)", marginRight: 4 }} />
            </button>

            {dropdownOpen && (
              <div className={styles.dropdown}>
                <div className={styles.dropdownHeader}>
                  <div className={styles.dropdownUserName}>Alex Morgan</div>
                  <div className={styles.dropdownUserEmail}>alex@pwb.dev</div>
                </div>
                <button className={styles.dropdownItem}>
                  <User size={14} />
                  My Profile
                </button>
                <button className={styles.dropdownItem}>
                  <Settings size={14} />
                  Settings
                </button>
                <div className={styles.dropdownDivider} />
                <button className={`${styles.dropdownItem} ${styles.danger}`}>
                  <LogOut size={14} />
                  Sign Out
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
