import { Injectable, signal } from '@angular/core';

interface Panel
{
    name: string;
    icon: string;
}

@Injectable
({
    providedIn: 'root'
})
export class PanelManager 
{
    currentPanel = signal<number>(0);

    panel: Panel[] = [
        { name: "Portfolio",    icon: "/assets/icons/portfolio.svg"},
        { name: "Market",       icon: "/assets/icons/market.svg"},
        { name: "News",         icon: "/assets/icons/newspaper.svg"},
        { name: "Community",    icon: "/assets/icons/community.svg"},
        { name: "Copilot",      icon: "/assets/icons/ai.svg"},
    ];
}