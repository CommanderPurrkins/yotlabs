import { Component, CUSTOM_ELEMENTS_SCHEMA, Input  } from "@angular/core";

@Component
({
  selector: "market-mini-chart",
  imports: [],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  templateUrl: "./market-mini-chart.component.html",
  styleUrl: "./market-mini-chart.component.css",
})
export class MarketMiniChart
{
    @Input() ticket: string = "";
}