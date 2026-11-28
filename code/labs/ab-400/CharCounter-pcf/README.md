# Lab AB-400 · PCF Character Counter

**Skills:** lifecycle events · manifest · interfaces · package/deploy/consume.

```bash
pac pcf init --namespace Ctso --name CharCounter --template field
# replace index.ts and ControlManifest.Input.xml with the lab files; add css/CharCounter.css
npm install && npm run build
npm start watch                         # test harness
pac auth create --environment https://<org>.crm.dynamics.com
pac pcf push --publisher-prefix ctso    # deploy to the dev environment
```

Then add the control to a single-line text column on a model-driven form (column → Components → Add component).

**Check your understanding:** what triggers `updateView`? Why must `notifyOutputChanged` be called before `getOutputs`? Why bump `version` in the manifest?

*Engineer Verduga*
