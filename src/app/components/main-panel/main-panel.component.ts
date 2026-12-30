import { Component, inject } from "@angular/core";
import { PortfolioPanel } from "./portfolio-panel/portfolio-panel.component";
import { PanelManager } from "../../services/panel-manager.service";
import { MarketPanel } from "./market-panel/market-panel.component";

@Component
({
  selector: "main-panel",
  imports: [PortfolioPanel, MarketPanel],
  templateUrl: "./main-panel.component.html",
  styleUrl: "./main-panel.component.css",
})
export class MainPanel
{
  panelManager = inject(PanelManager);
}