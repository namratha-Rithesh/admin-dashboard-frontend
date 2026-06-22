import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DashboardComponent } from './dashboard/dashboard.component';
import { SharedModule } from 'src/app/shared/shared.module';
import { DashboardRoutingModule } from './dashboard-routing.module';
import { SalesChartComponent } from './sales-chart/sales-chart.component';
import { OrdersChartComponent } from './orders-chart/orders-chart.component';
import { ProductsChartComponent } from './products-chart/products-chart.component';



@NgModule({
  declarations: [
    DashboardComponent,
    SalesChartComponent,
    OrdersChartComponent,
    ProductsChartComponent
  ],
  imports: [
    CommonModule,
    SharedModule, 
    DashboardRoutingModule
  ]
})
export class DashboardModule { }
