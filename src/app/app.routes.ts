import { Routes } from '@angular/router';
import { AdminDashboardComponent } from './pages/adminpages/admin-dashboard/admin-dashboard.component';
import { DashboardHomeComponent } from './pages/adminpages/dashboard-home/dashboard-home.component';
import { OrdersComponent } from './pages/adminpages/orders/orders.component';
import { ProductsComponent } from './pages/adminpages/products/products.component';
import { UsersComponent } from './pages/adminpages/users/users.component';
import { LogoutComponent } from './pages/adminpages/logout/logout.component';

export const routes: Routes = [
	{
		path: '',
		pathMatch: 'full',
		redirectTo: 'admin'
	},
	{
		path: 'admin',
		component: AdminDashboardComponent,
		children: [
			{ path: '', component: DashboardHomeComponent },
			{ path: 'products', component: ProductsComponent },
			{ path: 'users', component: UsersComponent },
			{ path: 'orders', component: OrdersComponent },
			{ path: 'logout', component: LogoutComponent }
		]
	},
	{
		path: '**',
		redirectTo: 'admin'
	}
];
