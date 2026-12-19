"use client";

import { Check } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const path = [
  { name: "Dashboard", idle: "Manager opens the request", done: "Approve pressed on R-1042" },
  { name: "API", idle: "One entry point for every screen", done: "Request received and validated" },
  { name: "Identity", idle: "Knows who is asking", done: "Manager role confirmed" },
  { name: "Business rules", idle: "Your approval policy, in code", done: "Within approval limit" },
  { name: "Database", idle: "One record, one truth", done: "Status saved with history" },
  { name: "Reporting", idle: "Counts update themselves", done: "Waiting total now 17" },
];

const rows = [
  ["R-1042", "Site survey, north building", "Field team", "Needs approval"],
  ["R-1041", "Supplier onboarding", "Purchasing", "In progress"],
  ["R-1039", "Replace access cards", "Facilities", "In progress"],
  ["R-1036", "Quarterly stock count", "Warehouse", "Scheduled"],
];

/** A working sample: approving the request shows each part of the system it passes through. */
export function OperationsDemo() {
  const [step, setStep] = useState(0); // 0 idle, 1..6 the part being reached
  const timer = useRef<number | undefined>(undefined);
  const complete = step === path.length;
  const running = step > 0 && !complete;

  useEffect(() => {
    if (!running) return;
    timer.current = window.setTimeout(() => setStep((value) => value + 1), 620);
    return () => window.clearTimeout(timer.current);
  }, [running, step]);

  const approve = () =>
    setStep(window.matchMedia("(prefers-reduced-motion: reduce)").matches ? path.length : 1);

  return (
    <div className="ops">
      <div className="ops-app">
        <div className="ops-side" aria-hidden="true">
          <b>Operations</b>
          {["Requests", "Schedule", "Customers", "Documents", "Reports", "Access"].map((item, index) => (
            <span key={item} className={index === 0 ? "on" : ""}>{item}</span>
          ))}
        </div>
        <div className="ops-main">
          <div className="ops-head">
            <h3>Requests</h3>
            <p>Sample data</p>
          </div>
          <dl className="ops-totals">
            <div><dt>Waiting for review</dt><dd>{complete ? 17 : 18}</dd></div>
            <div><dt>In progress</dt><dd>{complete ? 43 : 42}</dd></div>
            <div><dt>Due today</dt><dd>7</dd></div>
          </dl>
          <ul className="ops-rows">
            {rows.map(([id, title, team, status], index) => (
              <li key={id}>
                <span className="ops-id">{id}</span>
                <b>{title}</b>
                <span className="ops-team">{team}</span>
                {index > 0 ? (
                  <span className="ops-status">{status}</span>
                ) : complete ? (
                  <span className="ops-status ops-ok"><Check size={14} aria-hidden="true" />Approved</span>
                ) : (
                  <button type="button" onClick={approve} aria-disabled={running}>{running ? "Approving" : "Approve"}</button>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="ops-trace">
        <ol>
          {path.map((part, index) => (
            <li key={part.name} data-done={index < step}>
              <b>{part.name}</b>
              <span>{index < step ? part.done : part.idle}</span>
            </li>
          ))}
        </ol>
        <p role="status">
          {complete ? "Approved. The request passed through all six parts." : running ? "Request in progress." : "Press Approve to follow one request through the system."}
          {complete && <button type="button" onClick={() => setStep(0)}>Run it again</button>}
        </p>
      </div>
    </div>
  );
}
