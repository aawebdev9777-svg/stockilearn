import { useEffect } from "react";

const setMeta = (selector, attr, value) => {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement("meta");
    const [key, val] = attr;
    el.setAttribute(key, val);
    document.head.appendChild(el);
  }
  el.setAttribute("content", value);
};

export default function PageMeta({ title, description, path }) {
  useEffect(() => {
    const prevTitle = document.title;
    const prevDesc = document.head.querySelector('meta[name="description"]')?.getAttribute("content") || "";
    const prevOgTitle = document.head.querySelector('meta[property="og:title"]')?.getAttribute("content") || "";
    const prevOgDesc = document.head.querySelector('meta[property="og:description"]')?.getAttribute("content") || "";
    const prevTwTitle = document.head.querySelector('meta[name="twitter:title"]')?.getAttribute("content") || "";
    const prevTwDesc = document.head.querySelector('meta[name="twitter:description"]')?.getAttribute("content") || "";

    document.title = title;
    setMeta('meta[name="description"]', ["name", "description"], description);
    setMeta('meta[property="og:title"]', ["property", "og:title"], title);
    setMeta('meta[property="og:description"]', ["property", "og:description"], description);
    setMeta('meta[property="og:url"]', ["property", "og:url"], `${window.location.origin}${path}`);
    setMeta('meta[name="twitter:title"]', ["name", "twitter:title"], title);
    setMeta('meta[name="twitter:description"]', ["name", "twitter:description"], description);

    return () => {
      document.title = prevTitle;
      setMeta('meta[name="description"]', ["name", "description"], prevDesc);
      setMeta('meta[property="og:title"]', ["property", "og:title"], prevOgTitle);
      setMeta('meta[property="og:description"]', ["property", "og:description"], prevOgDesc);
      setMeta('meta[name="twitter:title"]', ["name", "twitter:title"], prevTwTitle);
      setMeta('meta[name="twitter:description"]', ["name", "twitter:description"], prevTwDesc);
    };
  }, [title, description, path]);

  return null;
}