import { Injectable, signal } from '@angular/core';
import { invoke, isTauri  } from '@tauri-apps/api/core';

interface Assets
{
    "ticker": string; 
    "amount": number; 
    "invested": number;
}

interface Portfolio
{
    stocks: Assets[];
    ETFs: Assets[];
    cripto: Assets[];
}

@Injectable
({
    providedIn: 'root'
})
export class PortfolioService 
{
    portfolio = signal<Portfolio>({stocks:[], ETFs:[], cripto:[]});

    async getPortfolio()
    {
        if (!isTauri())
        {
            const response = await fetch("http://localhost:3000/portfolio");

            if (!response.ok) 
            {
                throw new Error("Portfolio API error");
            }

            this.portfolio.set(await response.json() as Portfolio);

            return;
        }
        else if (isTauri())
        {
            this.portfolio.set(await invoke<Portfolio>('get_portfolio'));

            return;
        }
    }
}
