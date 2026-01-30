import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NgApexchartsModule } from 'ng-apexcharts';
import {
    ShieldCheck,
    AlertCircle,
    CheckCircle,
    LucideAngularModule
} from 'lucide-angular';

@Component({
    selector: 'app-regulatory-compliance',
    standalone: true,
    imports: [CommonModule, NgApexchartsModule, LucideAngularModule],
    templateUrl: './regulatory-compliance.html',
    styleUrl: './regulatory-compliance.css'
})
export class RegulatoryCompliance {
    readonly shieldIcon = ShieldCheck;
    readonly alertIcon = AlertCircle;
    readonly checkIcon = CheckCircle;

    public scoreOptions: any = {
        series: [92],
        chart: { type: 'radialBar', height: 350 },
        plotOptions: {
            radialBar: {
                startAngle: -135,
                endAngle: 135,
                hollow: { size: '70%' },
                dataLabels: {
                    name: { show: false },
                    value: { fontSize: '30px', show: true }
                }
            }
        },
        fill: { type: 'gradient', gradient: { shade: 'dark', type: 'horizontal', gradientToColors: ['#10b981'], stops: [0, 100] } },
        stroke: { lineCap: 'round' },
        labels: ['Compliance Score']
    };

    public trendOptions: any = {
        series: [
            { name: 'Issues', data: [31, 40, 28, 51, 42, 109, 100] }
        ],
        chart: { type: 'area', height: 250, toolbar: { show: false } },
        colors: ['#2563eb'],
        stroke: { curve: 'smooth' },
        xaxis: { categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'] }
    };

    issues = [
        { issue: 'Rest Tores', location: 'Applis', status: 'In Progress' },
        { issue: 'Adte Barnages', location: 'Autio', status: 'Resolved' },
    ];
}
