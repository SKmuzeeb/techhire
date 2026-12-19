"use client";

import { motion, useReducedMotion } from "motion/react";

export function EngineeringVisual() {
  const reduce = useReducedMotion();

  return (
    <div className="engineering-visual" aria-label="Engineering ecosystem visualization">
      <div className="orbit orbit-one" />
      <div className="orbit orbit-two" />
      <motion.div
        className="core-interface"
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: reduce ? 0 : 0.7 }}
      >
        <div className="core-browser-bar"><i /><i /><i /></div>
        <div className="core-screen">
          <span className="core-kicker" />
          <span className="core-title" />
          <div className="core-panels"><i /><i /><i /></div>
        </div>
      </motion.div>
      {[
        ["Design", "01", "node-design"],
        ["Architecture", "02", "node-architecture"],
        ["Quality", "03", "node-quality"],
        ["Deploy", "04", "node-deploy"],
      ].map(([label, number, className], index) => (
        <motion.div
          className={`engineering-node ${className}`}
          key={label}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: reduce ? 0 : 0.25 + index * 0.12, duration: reduce ? 0 : 0.45 }}
        >
          <span>{number}</span>
          <b>{label}</b>
        </motion.div>
      ))}
      <svg className="engineering-lines" viewBox="0 0 600 520" aria-hidden="true">
        <path d="M300 260 C230 230 180 170 145 130" />
        <path d="M300 260 C370 215 430 170 465 118" />
        <path d="M300 260 C220 300 170 350 138 398" />
        <path d="M300 260 C380 302 430 350 472 400" />
      </svg>
    </div>
  );
}
