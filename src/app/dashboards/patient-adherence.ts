import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NgApexchartsModule } from 'ng-apexcharts';
import {
    UserRoundCheck,
    Calendar,
    Clock,
    LucideAngularModule
} from 'lucide-angular';

@Component({
    selector: 'app-patient-adherence',
    standalone: true,
    imports: [CommonModule, NgApexchartsModule, LucideAngularModule],
    templateUrl: './patient-adherence.html',
    styleUrl: './patient-adherence.css'
})
export class PatientAdherence {
    readonly userIcon = UserRoundCheck;
    readonly calendarIcon = Calendar;
    readonly clockIcon = Clock;

    public adherenceOptions: any = {
        series: [78],
        chart: { type: 'radialBar', height: 300 },
        plotOptions: {
            radialBar: {
                hollow: { size: '65%' },
                dataLabels: {
                    name: { show: false },
                    value: { fontSize: '32px', show: true }
                }
            }
        },
        colors: ['#0ea5e9'],
        labels: ['Adherence Rate']
    };

    public ageOptions: any = {
        series: [
            { name: 'Adherence', data: [85, 75, 65, 80] }
        ],
        chart: { type: 'bar', height: 250, toolbar: { show: false } },
        colors: ['#2563eb'],
        xaxis: { categories: ['19-30', '31-50', '51-70', '71+'] }
    };

    public doseTrendOptions: any = {
        series: [
            { name: 'Missed Doses', data: [12, 18, 15, 22, 16, 25, 20] }
        ],
        chart: { type: 'area', height: 250, toolbar: { show: false } },
        colors: ['#ef4444'],
        stroke: { curve: 'smooth' },
        xaxis: { categories: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'] }
    };
}
