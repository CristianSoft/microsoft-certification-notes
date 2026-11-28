# AB-400 · Practice Questions

> These are original practice questions I wrote for self-assessment. They are not exam questions.

**1.** A plug-in must set a column value on Create without issuing an extra Update call. Which stage should you register it in?
A. PreValidation  B. PreOperation  C. PostOperation sync  D. PostOperation async
<details><summary>Answer</summary>

**B.** Changes to Target in PreOperation are saved with the operation.

</details>

**2.** A plug-in that updates the same table is causing an infinite loop. Which TWO actions help? (Choose two.)
A. Check `context.Depth`  B. Set filtering attributes on the Update step  C. Use `AllColumns`  D. Register it as PreValidation
<details><summary>Answer</summary>

**A and B.**

</details>

**3.** A plug-in must read a secret from Azure Key Vault without storing credentials. What should you configure?
A. Secure configuration  B. Environment variable of type text  C. Power Platform managed identity for the plug-in  D. Shared variables
<details><summary>Answer</summary>

**C.**

</details>

**4.** An integration receives HTTP 429 from the Dataverse Web API. What must it do?
A. Retry immediately  B. Wait for the `Retry-After` duration, then retry  C. Switch to another user  D. Give up
<details><summary>Answer</summary>

**B.** Switching users to bypass limits is not the intended pattern.

</details>

**5.** You must load 200,000 records into an elastic table as fast as possible. Which API should you use?
A. Individual Create calls  B. ExecuteMultiple  C. CreateMultiple  D. ExecuteTransaction
<details><summary>Answer</summary>

**C.** The bulk operation messages give the highest throughput.

</details>

**6.** An external system must receive only the rows changed since its last sync, including deletions. What should you use?
A. Audit history  B. Change tracking with a delta link  C. A Power BI dataflow  D. Synapse Link
<details><summary>Answer</summary>

**B.**

</details>

**7.** A PCF control must use the device camera. What must you add to the manifest?
A. `<uses-feature name="Device.captureImage" required="true"/>`  B. A web resource  C. `<platform-library>`  D. A data-set
<details><summary>Answer</summary>

**A.**

</details>

**8.** Which PCF method returns values to the hosting form after `notifyOutputChanged` is called?
A. init  B. updateView  C. getOutputs  D. destroy
<details><summary>Answer</summary>

**C.**

</details>

**9.** A custom connector must route requests to a different host URL depending on the region chosen in the connection. What should you use?
A. Custom code  B. Policy template: dynamic host URL / set host URL  C. x-ms-visibility  D. A child flow
<details><summary>Answer</summary>

**B.**

</details>

**10.** Developers want a full React SPA governed by DLP and using Power Platform connectors. What should they build?
A. Web resource  B. Canvas app  C. Power Apps code app  D. Power Pages site
<details><summary>Answer</summary>

**C.**

</details>

**11.** A model-driven form must open a custom page as a centered dialog. Which call is correct?
A. `Xrm.Navigation.openForm`  B. `Xrm.Navigation.navigateTo({pageType:"custom", name:"ctso_page"}, {target:2})`  C. `Xrm.Utility.openWebResource`  D. `formContext.ui.setFormNotification`
<details><summary>Answer</summary>

**B.**

</details>

**12.** Which TWO options let Azure Service Bus receive Dataverse events without custom code? (Choose two.)
A. Register a Service Bus service endpoint and a step with the Plug-in Registration Tool  B. Configure Dataverse business events and subscribe through Azure  C. A JavaScript web resource  D. A canvas app timer
<details><summary>Answer</summary>

**A and B.**

</details>

**13.** A cloud flow should run only when an opportunity's status changes to Won. Which TWO settings reduce unnecessary runs? (Choose two.)
A. Filtering columns = statuscode  B. Filter rows / trigger condition for statuscode = Won  C. Retry policy = none  D. Concurrency = 50
<details><summary>Answer</summary>

**A and B.**

</details>

**14.** A Foundry agent written in Python must read and update Dataverse records while respecting Dataverse security, with minimal custom code. What should you use?
A. Direct SQL access  B. The Dataverse MCP server as a tool  C. Synapse Link  D. Excel export
<details><summary>Answer</summary>

**B.**

</details>

**15.** A managed solution update does not change a form in production because someone customised it directly there. What should you do?
A. Delete the managed solution  B. Remove the active (unmanaged) customization layer  C. Import as unmanaged  D. Increase the version only
<details><summary>Answer</summary>

**B.**

</details>

*Engineer Verduga*
