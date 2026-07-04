import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { initSiteInteractions } from "../lib/initSiteInteractions";

function ensureDescriptionMeta(description) {
  let meta = document.querySelector('meta[name="description"]');
  if (!meta) {
    meta = document.createElement("meta");
    meta.setAttribute("name", "description");
    document.head.appendChild(meta);
  }
  meta.setAttribute("content", description || "");
}

function isModifiedClick(event) {
  return event.metaKey || event.ctrlKey || event.shiftKey || event.altKey;
}

export default function PageShell({ pageId, title, description, children }) {
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    document.body.setAttribute("data-page", pageId || "");
    document.title = title || "Rang E Henna";
    ensureDescriptionMeta(description);

    initSiteInteractions();

    if (!location.hash) {
      window.scrollTo(0, 0);
    }
  }, [description, location.hash, location.pathname, location.search, pageId, title]);

  useEffect(() => {
    function handleDocumentClick(event) {
      if (event.defaultPrevented || event.button !== 0 || isModifiedClick(event)) {
        return;
      }

      if (!(event.target instanceof Element)) {
        return;
      }

      const anchor = event.target.closest("a[href]");
      if (!anchor) {
        return;
      }

      const href = anchor.getAttribute("href") || "";
      const target = anchor.getAttribute("target");

      if (!href || href === "#" || target === "_blank" || href.startsWith("mailto:") || href.startsWith("tel:")) {
        return;
      }

      let url;
      try {
        url = new URL(href, window.location.origin);
      } catch {
        return;
      }

      if (url.origin !== window.location.origin) {
        return;
      }

      event.preventDefault();
      navigate(`${url.pathname}${url.search}${url.hash}`);
    }

    document.addEventListener("click", handleDocumentClick);
    return () => {
      document.removeEventListener("click", handleDocumentClick);
    };
  }, [navigate]);

  return children;
}
