import { Component,  ElementRef, AfterViewInit, ViewChild } from '@angular/core';
import { Chart, registerables } from 'chart.js';
import { DashboardService } from 'src/app/core/services/dashboard.service';

Chart.register(...registerables);

@Component({
  selector: 'app-products-chart',
  templateUrl: './products-chart.component.html',
  styleUrls: ['./products-chart.component.scss']
})
export class ProductsChartComponent implements AfterViewInit {
  
  constructor(private dashboardService: DashboardService) {}

  @ViewChild('productsChart') chartRef!: ElementRef;

  ngAfterViewInit(): void {
    this.dashboardService.getCategories().subscribe(data =>{
    new Chart(this.chartRef.nativeElement, {
      type: 'pie',
      data: {
        labels: ['Electronics', 'Clothing', 'Food'],
        datasets: [
          {
            data: [
              data.electronics,
              data.clothing,
              data.food
            ],
            backgroundColor: ['#3f51b5', '#ff9800', '#4caf50']
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false   // ✅ VERY IMPORTANT
      }
      });
    });
  }

}
