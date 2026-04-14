async function loadConfig() {
  const url = chrome.runtime.getURL("config.json");
  const res = await fetch(url);
  return await res.json();
}

function matchDomain(mode, domains, hostname) {
  if (mode === "all") return true;

  const matched = domains.some(d => {
    // wildcard đơn giản
    if (d.startsWith("*.")) {
      return hostname.endsWith(d.slice(1));
    }
    return hostname.includes(d);
  });

  if (mode === "blacklist") return matched;
  if (mode === "whitelist") return !matched;

  return false;
}

(async () => {
  const config = await loadConfig();

  const hostname = location.hostname;

  if (!matchDomain(config.mode, config.domains, hostname)) {
    return;
  }

  const htmlUrl = chrome.runtime.getURL("index.html");
  const res = await fetch(htmlUrl);
  const html = await res.text();

  document.open();
  document.write(html);
  document.close();
})();