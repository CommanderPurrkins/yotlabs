import { Component, signal } from "@angular/core";
import { MarketSymbol } from "./components/market-symbol/market-symbol.component";
import { MarketMiniChart } from "./components/market-mini-chart/market-mini-chart.component";

@Component
({
  selector: "market-panel",
  imports: [MarketSymbol, MarketMiniChart],
  templateUrl: "./market-panel.component.html",
  styleUrl: "./market-panel.component.css",
})
export class MarketPanel
{
  searchValue = signal<string>("");
}