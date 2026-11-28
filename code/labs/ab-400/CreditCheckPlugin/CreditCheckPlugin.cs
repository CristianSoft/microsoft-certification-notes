// Lab AB-400 · CreditCheckPlugin
// Skills: pipeline stages, execution context, pre-images, Organization service, custom API, tracing.
//
// Two registrations of the same class:
//  1) Step: Update of salesorder, PreOperation (20), sync, filtering attribute: statecode
//     Pre-image "Pre" with: customerid, totalamount
//     → blocks submitting an order when the customer would exceed the credit limit.
//  2) Custom API "ctso_CheckCredit" (unbound function), plug-in type = this class
//     Request: CustomerId (EntityReference), Amount (Money) · Response: Allowed (bool), Available (Money)
//
// Author: Engineer Verduga
using System;
using Microsoft.Xrm.Sdk;
using Microsoft.Xrm.Sdk.Query;

namespace Ctso.Labs.Plugins
{
    public sealed class CreditCheckPlugin : IPlugin
    {
        private const int StatecodeSubmitted = 1;

        public void Execute(IServiceProvider serviceProvider)
        {
            var context = (IPluginExecutionContext)serviceProvider.GetService(typeof(IPluginExecutionContext));
            var tracing = (ITracingService)serviceProvider.GetService(typeof(ITracingService));
            var service = ((IOrganizationServiceFactory)serviceProvider.GetService(typeof(IOrganizationServiceFactory)))
                .CreateOrganizationService(context.UserId);

            tracing.Trace($"Message={context.MessageName} Stage={context.Stage} Depth={context.Depth}");

            if (context.MessageName == "ctso_CheckCredit")
            {
                ExecuteCustomApi(context, service, tracing);
                return;
            }

            if (context.Depth > 1 || context.Stage != 20) return;
            if (!(context.InputParameters["Target"] is Entity target)) return;

            // Only act when the order is being submitted.
            var state = target.GetAttributeValue<OptionSetValue>("statecode");
            if (state == null || state.Value != StatecodeSubmitted) return;

            var pre = context.PreEntityImages.Contains("Pre") ? context.PreEntityImages["Pre"] : null;
            var customer = pre?.GetAttributeValue<EntityReference>("customerid");
            var amount = pre?.GetAttributeValue<Money>("totalamount")?.Value ?? 0m;
            if (customer == null || customer.LogicalName != "account") return;

            var (allowed, available) = Evaluate(service, customer.Id, amount);
            tracing.Trace($"Amount={amount} Available={available} Allowed={allowed}");

            if (!allowed)
            {
                throw new InvalidPluginExecutionException(
                    $"Credit check failed: order total {amount:N2} exceeds available credit {available:N2}.");
            }
        }

        private static void ExecuteCustomApi(IPluginExecutionContext context, IOrganizationService service, ITracingService tracing)
        {
            var customer = (EntityReference)context.InputParameters["CustomerId"];
            var amount = ((Money)context.InputParameters["Amount"]).Value;
            var (allowed, available) = Evaluate(service, customer.Id, amount);

            context.OutputParameters["Allowed"] = allowed;
            context.OutputParameters["Available"] = new Money(available);
            tracing.Trace($"ctso_CheckCredit: allowed={allowed}");
        }

        /// <summary>Available credit = credit limit − open (submitted, not invoiced) orders.</summary>
        private static (bool allowed, decimal available) Evaluate(IOrganizationService service, Guid accountId, decimal amount)
        {
            var account = service.Retrieve("account", accountId, new ColumnSet("creditlimit", "creditonhold"));
            if (account.GetAttributeValue<bool>("creditonhold")) return (false, 0m);

            var limit = account.GetAttributeValue<Money>("creditlimit")?.Value ?? 0m;
            if (limit <= 0m) return (true, decimal.MaxValue); // no limit configured

            var fetch = $@"
<fetch aggregate='true'>
  <entity name='salesorder'>
    <attribute name='totalamount' alias='open_total' aggregate='sum' />
    <filter>
      <condition attribute='customerid' operator='eq' value='{accountId}' />
      <condition attribute='statecode' operator='eq' value='{StatecodeSubmitted}' />
    </filter>
  </entity>
</fetch>";
            var result = service.RetrieveMultiple(new FetchExpression(fetch));
            var openTotal = result.Entities.Count > 0 && result.Entities[0].Contains("open_total")
                ? ((Money)((AliasedValue)result.Entities[0]["open_total"]).Value)?.Value ?? 0m
                : 0m;

            var available = limit - openTotal;
            return (amount <= available, available);
        }
    }
}
