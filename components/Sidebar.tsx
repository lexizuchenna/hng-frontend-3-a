"use client";

import { useMainContext } from "@/providers/MainProvider";
import Categories from "./Categories";

export default function Sidebar() {
  const { setShowSidebar } = useMainContext();
  return (
    <section
      className="sidebar-container"
      onClick={(e) =>
        setShowSidebar((prev) =>
          // @ts-ignore
          e.target.classList[0] === "sidebar-container" ? false : prev
        )
      }
    >
      <div className="sidebar">
        <Categories onClick={() => setShowSidebar(false)} />
      </div>
    </section>
  );
}
