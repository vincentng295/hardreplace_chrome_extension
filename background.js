const RULE_ID = 1;

async function loadConfig() {
  const url = chrome.runtime.getURL("config.json");
  const res = await fetch(url);
  return await res.json();
}

function buildCondition(mode, domains) {
  let condition = {
    resourceTypes: ["main_frame"]
  };

  if (mode === "all") {
    condition.urlFilter = "*";
  } else if (mode === "blacklist") {
    condition.urlFilter = domains.map(d => `||${d}`).join("|");
  } else if (mode === "whitelist") {
    condition.regexFilter = `^(?!.*(${domains.join("|")})).*$`;
  }

  return condition;
}

async function applyRules() {
  const config = await loadConfig();

  const rule = {
    id: RULE_ID,
    priority: 1,
    action: {
      type: "redirect",
      redirect: {
        "extensionPath": "/index.html"
      }
    },
    condition: buildCondition(config.mode, config.domains)
  };

  await chrome.declarativeNetRequest.updateDynamicRules({
    removeRuleIds: [RULE_ID],
    addRules: [rule]
  });
}

chrome.runtime.onInstalled.addListener(applyRules);
chrome.runtime.onStartup.addListener(applyRules);