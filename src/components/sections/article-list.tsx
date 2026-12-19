"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { articles } from "@/data/articles";

const categories = ["All", ...new Set(articles.map((article) => article.category))];

export function ArticleList() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const shown = articles.filter((article) =>
    (category === "All" || article.category === category) && `${article.title} ${article.excerpt}`.toLowerCase().includes(query.trim().toLowerCase()));
  return (
    <>
      <div className="read-tools">
        <label>Search articles<input type="search" value={query} onChange={(event) => setQuery(event.target.value)} /></label>
        <div className="filter" role="group" aria-label="Topics">
          {categories.map((item) => <button type="button" aria-pressed={category === item} onClick={() => setCategory(item)} key={item}>{item}</button>)}
        </div>
      </div>
      <ul className="tiles">
        {shown.map((article) => (
          <li key={article.slug}>
            <Link href={`/insights/${article.slug}`}>
              <span className="tile-art"><Image src={`/images/openings/${article.slug}.webp`} alt="" fill sizes="(max-width: 640px) 100vw, 420px" /></span>
              <b>{article.title}</b>
              <span>{article.excerpt}</span>
              <ArrowUpRight aria-hidden="true" size={22} />
            </Link>
          </li>
        ))}
      </ul>
      <p role="status">{shown.length === 0 && "No articles match. Try another word."}</p>
    </>
  );
}
