import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
    NgApexchartsModule
} from 'ng-apexcharts';
import {
    TrendingUp,
    DollarSign,
    ShoppingBag,
    Users,
    LucideAngularModule
} from 'lucide-angular';

@Component({
    selector: 'app-sales-revenue',
    standalone: true,
    imports: [CommonModule, NgApexchartsModule, LucideAngularModule],
    templateUrl: './sales-revenue.html',
    styleUrl: './sales-revenue.css'
})
export class SalesRevenue {
    readonly trendingIcon = TrendingUp;
    readonly dollarIcon = DollarSign;
    readonly bagIcon = ShoppingBag;
    readonly usersIcon = Users;

    // Chart options typed as any to bypass strict ApexCharts type checks in templates
    public regionChartOptions: any = {
        series: [
            { name: 'Revenue', data: [32, 25, 18, 22, 12, 35, 28, 15] }
        ],
        chart: { type: 'bar', height: 300, toolbar: { show: false } },
        plotOptions: {
            bar: { borderRadius: 4, columnWidth: '45%' }
        },
        colors: ['#2563eb'],
        xaxis: {
            categories: ['North America', 'Europe', 'Latin America', 'Asia', 'Middle East', 'Africa', 'Oceania', 'Other']
        }
    };

    public productsChartOptions: any = {
        series: [
            { name: 'Sales', data: [850, 720, 610, 580, 420] }
        ],
        chart: { type: 'bar', height: 350, toolbar: { show: false } },
        plotOptions: {
            bar: { horizontal: true, borderRadius: 6 }
        },
        colors: ['#0ea5e9'],
        xaxis: {
            categories: ['Lipitor', 'Zytiga', 'Ozempic', 'Keytruda', 'Humira']
        }
    };

    public trendChartOptions: any = {
        series: [
            { name: '2022', data: [31, 40, 28, 51, 42, 109, 100] },
            { name: '2021', data: [11, 32, 45, 32, 34, 52, 41] }
        ],
        chart: { type: 'area', height: 300, toolbar: { show: false } },
        dataLabels: { enabled: false },
        stroke: { curve: 'smooth' },
        colors: ['#2563eb', '#64748b'],
        xaxis: {
            categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul']
        }
    };
}
