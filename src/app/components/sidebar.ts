import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import {
    LayoutDashboard,
    ShoppingCart,
    Package,
    Stethoscope,
    ShieldCheck,
    FlaskConical,
    UserRoundCheck,
    LogOut,
    LucideAngularModule
} from 'lucide-angular';

@Component({
    selector: 'app-sidebar',
    standalone: true,
    imports: [CommonModule, RouterLink, RouterLinkActive, LucideAngularModule],
    templateUrl: './sidebar.html',
    styleUrl: './sidebar.css'
})
export class Sidebar {
    readonly dashboardIcon = LayoutDashboard;
    readonly salesIcon = ShoppingCart;
    readonly inventoryIcon = Package;
    readonly physicianIcon = Stethoscope;
    readonly complianceIcon = ShieldCheck;
    readonly clinicalIcon = FlaskConical;
    readonly patientIcon = UserRoundCheck;
    readonly logoutIcon = LogOut;

    menuItems = [
        { label: 'Sales & Revenue', path: '/sales', icon: this.salesIcon },
        { label: 'Inventory & Stock', path: '/inventory', icon: this.inventoryIcon },
        { label: 'Physician Trends', path: '/physician-trends', icon: this.physicianIcon },
        { label: 'Regulatory', path: '/regulatory', icon: this.complianceIcon },
        { label: 'Clinical Trials', path: '/clinical-trials', icon: this.clinicalIcon },
        { label: 'Patient Adherence', path: '/patient-adherence', icon: this.patientIcon },
    ];
}
