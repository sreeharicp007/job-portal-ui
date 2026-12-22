import { useId } from "react";

// "center" centres the tooltip over its trigger; "start" aligns it to the
// trigger's left edge so it stays on screen when the trigger sits near the left.
const ALIGN_CLASSES = {
  center: {
    panel: "left-1/2 -translate-x-1/2",
    arrow: "left-1/2 -translate-x-1/2",
  },
  start: {
    panel: "left-0",
    arrow: "left-6",
  },
};

export const Tooltip = ({ title, content, align = "center", children }) => {
  const tooltipId = useId();
  const alignClasses = ALIGN_CLASSES[align] ?? ALIGN_CLASSES.center;

  return (
    <span className="group/tooltip relative inline-block">
      <span
        tabIndex={0}
        aria-describedby={tooltipId}
        className="group relative inline-block cursor-help rounded-lg hover:text-white focus:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-400 focus-visible:ring-offset-4 focus-visible:ring-offset-gray-900 transition-colors duration-300"
      >
        {children}
      </span>

      {/* Bottom padding bridges the gap so the tooltip stays open while the pointer moves onto it */}
      <span
        id={tooltipId}
        role="tooltip"
        className={`absolute bottom-full ${alignClasses.panel} z-20 w-52 sm:w-64 pb-4 invisible opacity-0 group-hover/tooltip:visible group-hover/tooltip:opacity-100 group-focus-within/tooltip:visible group-focus-within/tooltip:opacity-100 transition-all duration-300`}
      >
        <span className="relative block rounded-xl border border-gray-700 bg-gray-800 p-4 text-left shadow-2xl">
          <span className="mb-1 block text-sm font-bold bg-gradient-to-r from-primary-400 to-purple-400 bg-clip-text text-transparent">
            {title}
          </span>
          <span className="block text-xs leading-relaxed text-gray-300">
            {content}
          </span>
          <span
            aria-hidden="true"
            className={`absolute -bottom-1.5 ${alignClasses.arrow} h-3 w-3 rotate-45 border-b border-r border-gray-700 bg-gray-800`}
          ></span>
        </span>
      </span>
    </span>
  );
};
