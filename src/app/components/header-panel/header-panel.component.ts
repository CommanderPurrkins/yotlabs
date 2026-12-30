import { Component, inject, signal } from "@angular/core";
import { PanelManager } from "../../services/panel-manager.service";

@Component
({
  selector: "header-panel",
  imports: [],
  templateUrl: "./header-panel.component.html",
  styleUrl: "./header-panel.component.css",
})
export class HeaderPanel
{
    panelManager = inject(PanelManager);

    asideEnabled = signal(true);

    get panelIcon(): string
    {
        return this.panelManager.panel[this.panelManager.currentPanel()].icon;
    }

    get panelName(): string
    {
        return this.panelManager.panel[this.panelManager.currentPanel()].name;
    }

    changeAsideState()
    {
        this.asideEnabled.update((value: boolean) => !value);

        document.documentElement.style.setProperty("--aside-panel-width", this.asideEnabled() ? '15%' : '0%');
    }
}
