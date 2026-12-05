
import { motion } from "motion/react";

// ==========================================
// REVEAL ANIMATION
// ==========================================

export function Reveal({
  children,
  className = "",
  delay = 0,
  duration = 0.6,
  y = 24,
  amount = 0.2,
  once = true,
  ...props
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, amount }}
      transition={{
        duration,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
}

// ==========================================
// REVEAL FROM RIGHT
// ==========================================

export function RevealRight({
  children,
  className = "",
  delay = 0,
  duration = 0.65,
  x = 30,
  amount = 0.15,
  once = true,
  ...props
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once, amount }}
      transition={{
        duration,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
}

// ==========================================
// REVEAL FROM LEFT
// ==========================================

export function RevealLeft({
  children,
  className = "",
  delay = 0,
  duration = 0.65,
  x = -30,
  amount = 0.15,
  once = true,
  ...props
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once, amount }}
      transition={{
        duration,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
}

// ==========================================
// FADE IN
// ==========================================

export function FadeIn({
  children,
  className = "",
  delay = 0,
  duration = 0.6,
  amount = 0.2,
  once = true,
  ...props
}) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once, amount }}
      transition={{ duration, delay }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
}

// ==========================================
// STAGGER CONTAINER
// ==========================================

export function Stagger({
  children,
  className = "",
  stagger = 0.1,
  delay = 0,
  amount = 0.2,
  once = true,
  ...props
}) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            delayChildren: delay,
            staggerChildren: stagger,
          },
        },
      }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
}

// ==========================================
// STAGGER ITEM
// ==========================================

export function StaggerItem({
  children,
  className = "",
  y = 12,
  duration = 0.4,
  ...props
}) {
  return (
    <motion.div
      variants={{
        hidden: {
          opacity: 0,
          y,
        },
        visible: {
          opacity: 1,
          y: 0,
          transition: {
            duration,
            ease: "easeOut",
          },
        },
      }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
}

// ==========================================
// HOVER CARD
// ==========================================

export function HoverCard({
  children,
  className = "",
  hoverY = -3,
  ...props
}) {
  return (
    <motion.div
      whileHover={{ y: hoverY }}
      transition={{
        duration: 0.25,
        ease: "easeOut",
      }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
}
