import { Component, inject } from "@angular/core";
import { PanelSelectionRadio, RadioIndex } from "./component/panel-selection-radio.component";
import { PanelManager } from "../../services/panel-manager.service";

@Component
({
  selector: "aside-panel",
  imports: [PanelSelectionRadio],
  templateUrl: "./aside-panel.component.html",
  styleUrl: "./aside-panel.component.css",
})
export class AsidePanel
{
  panelManager = inject(PanelManager);

  panelIndex({ group, item }: RadioIndex): void 
  {
    const previos = this.radioGroup.slice(0, group).reduce((total, g) => total + g.radioItems.length, 0);

    this.panelManager.currentPanel.set(previos + item);
  } 

  radioGroup = [
    { 
      groupName: 'Platform',
      radioItems: [
        { url: '/assets/icons/portfolio.svg', title: 'Portfolio' },
        { url: '/assets/icons/market.svg', title: 'Market' },
        { url: '/assets/icons/newspaper.svg', title: 'News' },
      ],
    },
    { 
      groupName: 'Workspace',
      radioItems: [
        { url: '/assets/icons/community.svg', title: 'Community' },
      ],
    },
    { 
      groupName: 'Copilot',
      radioItems: [
        { url: '/assets/icons/ai.svg', title: 'Copilot' },
      ],
    }
  ];
}
