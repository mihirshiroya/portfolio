import { motion } from "framer-motion";
import type { ReactNode } from "react";

interface HoverRevealItemProps {
  icon: ReactNode;
  label: string;
  active?: boolean;
  onActivate?: () => void;
}

const HoverRevealItem = ({
  icon,
  label,
  active = false,
  onActivate,
}: HoverRevealItemProps) => {
  return (
    <div className="relative z-0 shrink-0 hover:z-10">
      <motion.button
        type="button"
        aria-label={label}
        aria-pressed={active}
        className="
          flex h-8 min-w-8 shrink-0 items-center
          overflow-hidden rounded-full
          border border-dashed border-muted-foreground/25
          bg-background text-muted-foreground
          cursor-pointer select-none
          hover:border-muted-foreground/50
          hover:text-foreground
        "
        initial="initial"
        animate={active ? "active" : "initial"}
        whileHover="hover"
        whileFocus="hover"
        onClick={onActivate}
        variants={{
          initial: { width: 32 },
          hover: { width: "auto" },
          active: { width: "auto" },
        }}
        transition={{
          type: "spring",
          stiffness: 300,
          damping: 28,
        }}
      >
        {/* Fixed-size icon container */}
        <div className="flex size-[30px] shrink-0 items-center justify-center">
          <motion.div
            className="
              flex size-4 items-center justify-center
              [&_svg]:size-4
              [&_img]:size-4
              [&_img]:object-contain
            "
            variants={{
              initial: { rotate: 0 },
              hover: { rotate: 360 },
              active: { rotate: 0 },
            }}
            transition={{ duration: 0.4 }}
          >
            {icon}
          </motion.div>
        </div>

        {/* Expandable label */}
        <motion.div
          className="overflow-hidden"
          variants={{
            initial: { width: 0, opacity: 0 },
            hover: { width: "auto", opacity: 1 },
            active: { width: "auto", opacity: 1 },
          }}
          transition={{ duration: 0.25 }}
        >
          <span className="block whitespace-nowrap pr-3 text-xs font-medium">
            {label}
          </span>
        </motion.div>
      </motion.button>
    </div>
  );
};

export default HoverRevealItem;