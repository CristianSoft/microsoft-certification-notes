# Lab AB-400 · Client Scripting

**Skills:** Client API object model · handler registration · Xrm.WebApi · navigation, dialogs and notifications · commands.

1. `npm i -D typescript @types/xrm` → compile `accountForm.ts` → upload the JS as a web resource `ctso_/scripts/accountForm.js`.
2. Account main form → Events: OnLoad `Ctso.AccountForm.onLoad`, OnSave `Ctso.AccountForm.onSave` (pass execution context).
3. Command designer → new command on the account main form → action **Run JavaScript** → `Ctso.AccountForm.openCreditReview` with parameter **PrimaryControl**.
4. Test: change the customer type, save with a negative credit limit, open the custom page dialog.

*Engineer Verduga*
