import { CalendarDays, House, ShoppingBasket, Wallet } from "lucide-react";
import { Link, useRouterState } from "@tanstack/react-router";

const destinations = [
  { label: "Home", to: "/", icon: House, match: (path: string) => path === "/" },
  {
    label: "Chronos",
    to: "/chronos",
    icon: CalendarDays,
    match: (path: string) => path.startsWith("/chronos"),
  },
  {
    label: "Grocery",
    to: "/grocery",
    icon: ShoppingBasket,
    match: (path: string) => path.startsWith("/grocery"),
  },
  {
    label: "Float",
    to: "/float",
    icon: Wallet,
    match: (path: string) => path.startsWith("/float"),
  },
] as const;

export function MobileTabBar() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });

  return (
    <nav aria-label="App navigation" className="mobile-tab-bar md:hidden print:hidden">
      {destinations.map(({ label, to, icon: Icon, match }) => {
        const active = match(pathname);
        return (
          <Link
            key={to}
            to={to}
            aria-current={active ? "page" : undefined}
            className={`mobile-tab-bar__item ${active ? "is-active" : ""}`}
          >
            <Icon className="h-5 w-5" aria-hidden="true" />
            <span>{label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
