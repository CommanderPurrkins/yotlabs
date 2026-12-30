import { Component, CUSTOM_ELEMENTS_SCHEMA, Input  } from "@angular/core";

@Component
({
  selector: "market-symbol",
  imports: [],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  templateUrl: "./market-symbol.component.html",
  styleUrl: "./market-symbol.component.css",
})
export class MarketSymbol
{
    @Input() ticket: string = "";
}