/**
 * Lab AB-400 · PCF lifecycle: init → updateView → getOutputs → destroy.
 * Author: Engineer Verduga
 */
import { IInputs, IOutputs } from "./generated/ManifestTypes";

export class CharCounter implements ComponentFramework.StandardControl<IInputs, IOutputs> {
  private input!: HTMLInputElement;
  private counter!: HTMLSpanElement;
  private notifyOutputChanged!: () => void;
  private value = "";
  private maxLength = 160;
  private readonly onInput = (): void => {
    this.value = this.input.value;
    this.render();
    this.notifyOutputChanged(); // asks the host to call getOutputs()
  };

  public init(
    context: ComponentFramework.Context<IInputs>,
    notifyOutputChanged: () => void,
    _state: ComponentFramework.Dictionary,
    container: HTMLDivElement
  ): void {
    this.notifyOutputChanged = notifyOutputChanged;
    container.classList.add("ctso-charcounter");

    this.input = document.createElement("input");
    this.input.type = "text";
    this.input.addEventListener("input", this.onInput);

    this.counter = document.createElement("span");
    this.counter.className = "ctso-charcounter__count";

    container.append(this.input, this.counter);
    this.updateView(context);
  }

  public updateView(context: ComponentFramework.Context<IInputs>): void {
    this.value = context.parameters.value.raw ?? "";
    this.maxLength = context.parameters.maxLength.raw ?? 160;
    this.input.disabled = context.mode.isControlDisabled;
    if (this.input.value !== this.value) this.input.value = this.value;
    this.render();
  }

  public getOutputs(): IOutputs {
    return { value: this.value, isOverLimit: this.value.length > this.maxLength };
  }

  public destroy(): void {
    this.input.removeEventListener("input", this.onInput);
  }

  private render(): void {
    const len = this.value.length;
    this.counter.textContent = `${len} / ${this.maxLength}`;
    this.counter.classList.toggle("is-over", len > this.maxLength);
  }
}
