import { Routes } from '@angular/router';
import { SalesRevenue } from './dashboards/sales-revenue';
import { InventoryStock } from './dashboards/inventory-stock';
import { PhysicianTrends } from './dashboards/physician-trends';
import { RegulatoryCompliance } from './dashboards/regulatory-compliance';
import { ClinicalTrials } from './dashboards/clinical-trials';
import { PatientAdherence } from './dashboards/patient-adherence';

export const routes: Routes = [
    { path: '', redirectTo: 'sales', pathMatch: 'full' },
    { path: 'sales', component: SalesRevenue },
    { path: 'inventory', component: InventoryStock },
    { path: 'physician-trends', component: PhysicianTrends },
    { path: 'regulatory', component: RegulatoryCompliance },
    { path: 'clinical-trials', component: ClinicalTrials },
    { path: 'patient-adherence', component: PatientAdherence },
];
