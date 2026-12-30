import { Component, Input, model } from "@angular/core";

interface RadioItem
{
  title: string;
  url: string;  
}

interface Radio
{
  groupName: string;
  radioItems: RadioItem[]; 
}

export interface RadioIndex 
{
  group: number;
  item: number;
}

@Component
({
  selector: "panel-selection-radio",
  imports: [],
  templateUrl: "./panel-selection-radio.component.html",
  styleUrl: "./panel-selection-radio.component.css",
})
export class PanelSelectionRadio
{
  @Input() radioGroup: Radio[] = [];

  radioValue = model<RadioIndex>({ group: 0, item: 0 });
}
