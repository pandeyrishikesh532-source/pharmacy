import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NgApexchartsModule } from 'ng-apexcharts';
import {
    FlaskConical,
    Users,
    Activity,
    LucideAngularModule
} from 'lucide-angular';

@Component({
    selector: 'app-clinical-trials',
    standalone: true,
    imports: [CommonModule, NgApexchartsModule, LucideAngularModule],
    templateUrl: './clinical-trials.html',
    styleUrl: './clinical-trials.css'
})
export class ClinicalTrials {
    readonly flaskIcon = FlaskConical;
    readonly usersIcon = Users;
    readonly activityIcon = Activity;

    public perfOptions: any = {
        series: [
            { name: 'Target', data: [44, 55, 41, 67, 22, 43] },
            { name: 'Enrolled', data: [13, 23, 20, 8, 13, 27] }
        ],
        chart: { type: 'bar', height: 300, toolbar: { show: false } },
        colors: ['#2563eb', '#10b981'],
        xaxis: { categories: ['Site 1', 'Site 2', 'Site 3', 'Site 4', 'Site 5', 'Site 6'] }
    };

    public eventOptions: any = {
        series: [
            { name: 'Severe', data: [10, 15, 8, 12, 7, 20] },
            { name: 'Mild', data: [20, 25, 22, 30, 25, 35] }
        ],
        chart: { type: 'line', height: 250, toolbar: { show: false } },
        stroke: { curve: 'smooth', width: 2 },
        colors: ['#ef4444', '#f59e0b'],
        xaxis: { categories: ['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5', 'Week 6'] }
    };
}
