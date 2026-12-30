import { Component } from "@angular/core";
import { NgxEchartsDirective } from 'ngx-echarts';
import * as echarts from 'echarts/core';
import type { EChartsCoreOption } from 'echarts/core';
import { PortfolioStockInfo } from "./component/portfolio-stock-info.component";

function fakePrices(start: number, days: number): number[] 
{
  const prices = [start];
  for (let i = 1; i < days; i++) 
  {
    prices.push(prices[i - 1] * (1 + (Math.random() - 0.5) * 0.02));
  }
  return prices;
}

// pasa precios a % respecto al primer día
function toPercent(prices: number[]): number[] 
{
  return prices.map(p => +((p / prices[0] - 1) * 100).toFixed(2));
}

const DAYS = 365;
const dates = Array.from({ length: DAYS }, (_, i) =>
  new Date(2026, 0, 1 + i).toLocaleDateString('es-ES')
);

const portfolio = toPercent(fakePrices(10000, DAYS));
const max = Math.max(0, ...portfolio);
const min = Math.min(0, ...portfolio);
const zero = max / (max - min || 1); // 0 = arriba, 1 = abajo

const gradient = new echarts.graphic.LinearGradient(0, 0, 0, 1, [
  { offset: 0, color: 'rgba(86, 141, 102, 0.95)' },
  { offset: zero, color: 'rgba(34, 197, 94, 0.05)' },
  { offset: zero, color: 'rgba(239, 68, 68, 0.05)' },
  { offset: 1, color: 'rgba(223, 128, 128, 0.95)' }
]);


@Component
({
  selector: "portfolio-panel",
  imports: [NgxEchartsDirective, PortfolioStockInfo],
  templateUrl: "./portfolio-panel.component.html",
  styleUrl: "./portfolio-panel.component.css",
})
export class PortfolioPanel
{
    option: EChartsCoreOption = {
    title: 
    {
      text: 'Portfolio',
      subtext: 'Portfolio Week Yield',
      left: 'center',
      textStyle: { color: '#F3F4F6' }
    },
    legend: 
    {
      top: 0,
      right: 0,          
      textStyle: { color: '#F3F4F6' }
    },
    textStyle: { color: '#F3F4F6' },

    tooltip: 
    {
      trigger: 'axis',
      axisPointer: 
      {
        type: 'cross',
        label: 
        {
          backgroundColor: '#343D37'
        }
      }
    },

    xAxis: 
    { 
      type: 'category', 
      boundaryGap: false, 
      data: dates 
    },
    yAxis: 
    { 
      type: 'value', 
      axisLabel: { formatter: '{value} %' } 
    },
    
    visualMap: 
    {
      show: false,
      type: 'piecewise',
      seriesIndex: 0,      
      dimension: 1,       
      pieces: 
      [
        { gt: 0, lte: 100000, color: '#72FF5C' },
        { gt: -100000, lte: 0, color: '#FF2E2E' }
      ]
    },
    
    series: 
    [
      {
        name: 'Portfolio',
        type: 'line',
        symbol: 'none',
        color: '#568D66',
        areaStyle: { color: gradient, opacity: 1 },
        data: portfolio
      },
      {
        name: 'S&P 500',
        type: 'line',
        symbol: 'none',
        color: '#F3F4F6',
        data: toPercent(fakePrices(6000, DAYS))
      },
    ]
  };
}