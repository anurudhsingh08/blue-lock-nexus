import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";

import type { NavItem } from "@/lib/nexus-data";

/** A menu entry: a module page when it has one, otherwise its section on the homepage. */
export function NavItemLink({
  item,
  className,
  onClick,
  children,
}: {
  item: NavItem;
  className?: string;
  onClick?: () => void;
  children?: ReactNode;
}) {
  const shared = { ...(className ? { className } : {}), ...(onClick ? { onClick } : {}) };
  if ("to" in item) {
    return (
      <Link to={item.to} activeProps={{ "aria-current": "page" }} {...shared}>
        {children ?? item.label}
      </Link>
    );
  }
  return (
    <Link to="/" hash={item.hash} {...shared}>
      {children ?? item.label}
    </Link>
  );
}
