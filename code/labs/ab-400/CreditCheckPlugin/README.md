# Lab AB-400 · Credit Check Plug-in and Custom API

**Skills:** pipeline stages · execution context · images · Organization service · custom API · Plug-in Registration Tool · performance.

## Steps

1. `dotnet new classlib -f net462 -n Ctso.Labs.Plugins` → add `Microsoft.CrmSdk.CoreAssemblies` → add `CreditCheckPlugin.cs` → sign the assembly.
2. **Plug-in Registration Tool** → register the assembly.
3. Register the step: `Update` · `salesorder` · **PreOperation** · synchronous · filtering attribute `statecode` · pre-image **Pre** (`customerid`, `totalamount`).
4. Create the **custom API** `ctso_CheckCredit` (unbound, **function**) with request parameters `CustomerId` (EntityReference), `Amount` (Money), response properties `Allowed` (Boolean) and `Available` (Money), and set its plug-in type to `CreditCheckPlugin`.
5. Test it:
   ```http
   GET [org]/api/data/v9.2/ctso_CheckCredit(CustomerId=@c,Amount=@a)?@c={'@odata.id':'accounts(<guid>)'}&@a=1500
   ```
6. Enable the **plug-in trace log** (All) and inspect the traces.

## Questions to answer after the lab

- Why PreOperation instead of PostOperation?
- Why use a pre-image instead of retrieving the order?
- What happens if you remove the filtering attribute?
- How would you move the credit evaluation to Azure if it took 30 seconds?

*Engineer Verduga*
