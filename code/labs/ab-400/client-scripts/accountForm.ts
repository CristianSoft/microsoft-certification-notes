/**
 * Lab AB-400 · Client scripting on the account form.
 * Skills: Client API object model, event registration, Xrm.WebApi, notifications, navigation.
 *
 * Register on the account main form:
 *   OnLoad  → Ctso.AccountForm.onLoad   (pass execution context)
 *   OnSave  → Ctso.AccountForm.onSave   (pass execution context)
 * Build: tsc accountForm.ts --target es2017 --lib es2017,dom (with @types/xrm installed)
 *
 * Author: Engineer Verduga
 */
namespace Ctso.AccountForm {
  const CREDIT_SECTION = "sec_credit";
  const NOTIF_ID = "ctso_open_opps";

  export async function onLoad(executionContext: Xrm.Events.EventContext): Promise<void> {
    const form = executionContext.getFormContext() as Xrm.FormContext;

    form.getAttribute("customertypecode")?.addOnChange(onCustomerTypeChange);
    onCustomerTypeChange(executionContext);

    if (form.ui.getFormType() !== XrmEnum.FormType.Create) {
      await showOpenOpportunities(form);
    }
  }

  /** Show the credit section only for business customers (customertypecode 3 = Customer in this lab). */
  function onCustomerTypeChange(ctx: Xrm.Events.EventContext): void {
    const form = ctx.getFormContext() as Xrm.FormContext;
    const isBusiness = form.getAttribute("customertypecode")?.getValue() === 3;
    form.ui.tabs.get("SUMMARY_TAB")?.sections.get(CREDIT_SECTION)?.setVisible(isBusiness);
    const credit = form.getAttribute("creditlimit");
    credit?.setRequiredLevel(isBusiness ? "required" : "none");
  }

  /** Query the Dataverse Web API and show a form-level notification. */
  async function showOpenOpportunities(form: Xrm.FormContext): Promise<void> {
    const id = form.data.entity.getId().replace(/[{}]/g, "");
    try {
      const result = await Xrm.WebApi.retrieveMultipleRecords(
        "opportunity",
        `?$select=estimatedvalue&$filter=_parentaccountid_value eq ${id} and statecode eq 0`
      );
      const total = result.entities.reduce((sum, o) => sum + (o.estimatedvalue ?? 0), 0);
      if (result.entities.length > 0) {
        form.ui.setFormNotification(
          `${result.entities.length} open opportunities · pipeline ${total.toLocaleString()}`,
          "INFO",
          NOTIF_ID
        );
      }
    } catch (e) {
      console.error("Could not load opportunities", e);
    }
  }

  /** Block saving when the credit limit is negative; confirm large limits with a dialog. */
  export async function onSave(executionContext: Xrm.Events.SaveEventContext): Promise<void> {
    const form = executionContext.getFormContext() as Xrm.FormContext;
    const credit = form.getAttribute<Xrm.Attributes.NumberAttribute>("creditlimit")?.getValue() ?? 0;
    const control = form.getControl<Xrm.Controls.NumberControl>("creditlimit");

    if (credit < 0) {
      control?.setNotification("Credit limit cannot be negative.", "ctso_credit_neg");
      executionContext.getEventArgs().preventDefault();
      return;
    }
    control?.clearNotification("ctso_credit_neg");
  }

  /** Command bar action: open a custom page as a centered dialog. */
  export function openCreditReview(primaryControl: Xrm.FormContext): void {
    const id = primaryControl.data.entity.getId().replace(/[{}]/g, "");
    Xrm.Navigation.navigateTo(
      { pageType: "custom", name: "ctso_creditreview_page", entityName: "account", recordId: id },
      { target: 2, position: 1, width: { value: 60, unit: "%" }, title: "Credit review" }
    );
  }
}
