import { Component, AfterViewInit} from "@angular/core";
//import AOS from 'aos';

import { AsidePanel } from "./components/aside-panel/aside-panel.component";
import { MainPanel } from "./components/main-panel/main-panel.component";
import { HeaderPanel } from "./components/header-panel/header-panel.component";

@Component
({
  selector: "app-root",
  imports: [AsidePanel, HeaderPanel, MainPanel],
  templateUrl: "./app.component.html",
  styleUrl: "./app.component.css",
})
export class App implements AfterViewInit
{
  ngAfterViewInit(): void
  {/* 
    AOS.init
    ({
      duration: 800,
      easing: 'ease-out',
      once: false,
      offset: 100,
      mirror: true
    });*/
  }
}
