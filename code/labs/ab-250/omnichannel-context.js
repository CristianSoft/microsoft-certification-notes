/**
 * Lab AB-250 · Read conversation context with the Omnichannel JavaScript API and
 * show it in a custom productivity pane panel (web resource).
 * Author: Engineer Verduga
 */
(function () {
  "use strict";

  async function renderContext() {
    const target = document.getElementById("ctx");
    try {
      // Context variables set by the pre-chat survey / workstream / agent.
      const context = await Microsoft.Omnichannel.getConversationContext();
      const vars = context && context.customerContext ? context.customerContext : {};
      const rows = Object.keys(vars)
        .map((k) => `<tr><th>${escapeHtml(k)}</th><td>${escapeHtml(String(vars[k] && vars[k].value !== undefined ? vars[k].value : vars[k]))}</td></tr>`)
        .join("");
      target.innerHTML = rows ? `<table>${rows}</table>` : "<p>No context variables.</p>";
    } catch (e) {
      target.textContent = "Context unavailable: " + e.message;
    }
  }

  function escapeHtml(s) {
    return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }

  // Refresh when a new conversation becomes active in the multi-session workspace.
  if (window.Microsoft && Microsoft.Omnichannel && Microsoft.Omnichannel.addEventListener) {
    Microsoft.Omnichannel.addEventListener("ConversationLoaded", renderContext);
  }
  document.addEventListener("DOMContentLoaded", renderContext);
})();
