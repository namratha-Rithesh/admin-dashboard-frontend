import { Component,  ElementRef, AfterViewInit, ViewChild } from '@angular/core';
import { Chart, registerables } from 'chart.js';
import { DashboardService } from 'src/app/core/services/dashboard.service';

Chart.register(...registerables);

@Component({
  selector: 'app-orders-chart',
  templateUrl: './orders-chart.component.html',
  styleUrls: ['./orders-chart.component.scss']
})
export class OrdersChartComponent implements AfterViewInit {

  constructor(private dashboardService: DashboardService){}

  @ViewChild('ordersChart') chartRef!: ElementRef;

  ngAfterViewInit(): void{
    
    this.dashboardService.getOrders().subscribe(data=> {
    new Chart(this.chartRef.nativeElement, {
      type: 'bar',
      data: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr'],
        datasets: [
          {
            label: 'Orders',
            data: data,
            backgroundColor: '#4caf50'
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
