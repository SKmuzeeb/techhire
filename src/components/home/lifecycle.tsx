"use client";

import { useEffect, useRef, useState } from "react";
import { LayerImage, type LayerId, slabOutline, stackLayers } from "./stack";

type LayerState = "off" | "plan" | "built";

const stages: Array<{
  name: string;
  copy: string;
  receive: string;
  open: number;
  layers: Record<LayerId, LayerState>;
  caption: string;
}> = [
  {
    name: "Discovery",
    copy: "We learn who the product is for, what happens today and what has to change. Constraints come out early, while they are still cheap.",
    receive: "A written scope and a list of open questions",
    open: 0.6,
    layers: { infra: "off", data: "off", verify: "off", services: "off", interface: "plan" },
    caption: "Only the need is defined",
  },
  {
    name: "Solution Architecture",
    copy: "We decide how the parts fit together: data, services, identity, integrations and where it will run. Trade-offs are written down.",
    receive: "An architecture you can question and approve",
    open: 1,
    layers: { infra: "plan", data: "plan", verify: "plan", services: "plan", interface: "plan" },
    caption: "Every layer is planned before any is built",
  },
  {
    name: "UX/UI Design",
    copy: "Screens are designed around real tasks and real content, for phones as well as desktops, then reviewed with you.",
    receive: "Approved screens and interaction details",
    open: 1,
    layers: { infra: "plan", data: "plan", verify: "plan", services: "plan", interface: "built" },
    caption: "The interface takes shape on the plan",
  },
  {
    name: "Development",
    copy: "Engineers build the data model, services and interface in visible stages, so you review working software rather than status reports.",
    receive: "Working increments you can open and try",
    open: 1,
    layers: { infra: "plan", data: "built", verify: "plan", services: "built", interface: "built" },
    caption: "Data and services connect to the interface",
  },
  {
    name: "Quality Assurance",
    copy: "Functions, permissions, devices, accessibility and failure cases are tested against what was agreed, and fixes are tested again.",
    receive: "Test findings and their resolution",
    open: 1,
    layers: { infra: "plan", data: "built", verify: "built", services: "built", interface: "built" },
    caption: "Verification sits between every change and release",
  },
  {
    name: "Deployment",
    copy: "We configure hosting, domain, SSL and environment variables, release the approved version and check it in place.",
    receive: "A live product in accounts you control",
    open: 0.45,
    layers: { infra: "built", data: "built", verify: "built", services: "built", interface: "built" },
    caption: "The layers close onto live infrastructure",
  },
  {
    name: "Ongoing Support",
    copy: "Updates, backups, monitoring and improvements continue under an agreed plan, with the people who know the system.",
    receive: "A maintenance plan and a direct contact",
    open: 0,
    layers: { infra: "built", data: "built", verify: "built", services: "built", interface: "built" },
    caption: "One working product, looked after",
  },
];

export function Lifecycle() {
  const [active, setActive] = useState(stages.length - 1);
  const list = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const items = Array.from(list.current?.children ?? []);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setActive(items.indexOf(entry.target));
      },
      { rootMargin: "-54% 0px -45% 0px" },
    );
    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  const stage = stages[active];

  return (
    <div className="life">
      <div className="life-visual" aria-hidden="true">
        <div className="stack life-stack" style={{ "--open": stage.open } as React.CSSProperties}>
          {stackLayers.map((layer) => (
            <div
              key={layer.id}
              className="layer"
              data-state={stage.layers[layer.id]}
              style={{ "--closed": layer.closed, "--far": layer.open } as React.CSSProperties}
            >
              <svg viewBox="0 0 1400 1100"><path d={slabOutline} /></svg>
              <LayerImage id={layer.id} sizes="(max-width: 900px) 60vw, 500px" />
            </div>
          ))}
        </div>
        <p className="life-caption"><b>{active + 1} of {stages.length}</b>{stage.caption}</p>
      </div>
      <ol className="life-steps" ref={list}>
        {stages.map((item, index) => (
          <li key={item.name} data-active={index === active}>
            <h3>{item.name}</h3>
            <p>{item.copy}</p>
            <p className="life-receive"><span>You receive</span>{item.receive}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
