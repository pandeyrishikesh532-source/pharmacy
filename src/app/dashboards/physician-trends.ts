import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NgApexchartsModule } from 'ng-apexcharts';
import {
    Stethoscope,
    MapPin,
    Activity,
    LucideAngularModule
} from 'lucide-angular';

@Component({
    selector: 'app-physician-trends',
    standalone: true,
    imports: [CommonModule, NgApexchartsModule, LucideAngularModule],
    templateUrl: './physician-trends.html',
    styleUrl: './physician-trends.css'
})
export class PhysicianTrends {
    readonly doctorIcon = Stethoscope;
    readonly mapIcon = MapPin;
    readonly activityIcon = Activity;

    public trendOptions: any = {
        series: [
            { name: 'Prescriptions', data: [10, 15, 18, 25, 22, 30, 35] }
        ],
        chart: { type: 'line', height: 250, toolbar: { show: false } },
        stroke: { curve: 'smooth', width: 3 },
        colors: ['#2563eb'],
        xaxis: {
            categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul']
        }
    };

    public classOptions: any = {
        series: [44, 55, 13, 43, 22],
        chart: { type: 'donut', height: 300 },
        labels: ['Antibiotics', 'Analgesics', 'Antivirals', 'Vitamins', 'Others'],
        colors: ['#2563eb', '#0ea5e9', '#64748b', '#10b981', '#f59e0b'],
        legend: { position: 'bottom' }
    };

    topDoctors = [
        { name: 'Dr. Sarah Wilson', specialty: 'Cardiology', prescriptions: 1250 },
        { name: 'Dr. James Smith', specialty: 'General Practice', prescriptions: 980 },
        { name: 'Dr. Emily Chen', specialty: 'Pediatrics', prescriptions: 840 },
    ];
}
