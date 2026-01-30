import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NgApexchartsModule } from 'ng-apexcharts';
import {
    Package,
    AlertTriangle,
    RefreshCcw,
    ChevronRight,
    LucideAngularModule
} from 'lucide-angular';

@Component({
    selector: 'app-inventory-stock',
    standalone: true,
    imports: [CommonModule, NgApexchartsModule, LucideAngularModule],
    templateUrl: './inventory-stock.html',
    styleUrl: './inventory-stock.css'
})
export class InventoryStock {
    readonly packageIcon = Package;
    readonly alertIcon = AlertTriangle;
    readonly refreshIcon = RefreshCcw;
    readonly chevronIcon = ChevronRight;

    public stockLevelsOptions: any = {
        series: [
            { name: 'Warehouse A', data: [44, 55, 41, 67, 22, 43] },
            { name: 'Warehouse B', data: [13, 23, 20, 8, 13, 27] },
            { name: 'Warehouse C', data: [11, 17, 15, 15, 21, 14] }
        ],
        chart: { type: 'bar', height: 350, stacked: true, toolbar: { show: false } },
        plotOptions: { bar: { horizontal: false } },
        xaxis: {
            categories: ['Category 1', 'Category 2', 'Category 3', 'Category 4', 'Category 5', 'Category 6']
        },
        colors: ['#2563eb', '#0ea5e9', '#64748b'],
        legend: { position: 'top' }
    };

    expiryItems = [
        { id: '12345', date: '05/15/2026', medicine: 'Aspirin', status: 'Warning' },
        { id: '98765', date: '04/10/2026', medicine: 'Insulin', status: 'Critical' },
        { id: '54321', date: '06/01/2026', medicine: 'Cough Syrup', status: 'OK' },
    ];
}
