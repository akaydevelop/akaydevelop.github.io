// Explicit language links always take priority, even when storage is blocked.
if (new URLSearchParams(location.search).get("lang") !== "pt") {
  let language;
  try {
    language = localStorage.getItem("cutflow-site-language");
  } catch {}
  if (
    language === "en" ||
    (!language && !/^pt(-|$)/i.test(navigator.language))
  ) {
    location.replace("en.html" + location.search + location.hash);
  }
}
