import { Routes } from '@angular/router';
import { AdminDashboardComponent } from './pages/adminpages/admin-dashboard/admin-dashboard.component';
import { DashboardHomeComponent } from './pages/adminpages/dashboard-home/dashboard-home.component';
import { OrdersComponent } from './pages/adminpages/orders/orders.component';
import { ProductsComponent } from './pages/adminpages/products/products.component';
import { UsersComponent } from './pages/adminpages/users/users.component';
import { LogoutComponent } from './pages/adminpages/logout/logout.component';
import { AuthPage } from './pages/auth-page/auth-page';
import { ProductsPage } from './pages/products-page/products-page';
import { Layout } from './pages/layout/layout';
import { Home } from './pages/home/home';
import { NotFound } from './pages/not-found/not-found';
import { CheckoutPage } from './pages/checkout-page/checkout-page';
import { ProductDetails } from './pages/product-details/product-details';
import { ProfilePage } from './pages/profile-page/profile-page';
import { authGuard } from './core/guards/auth.guard';
import { roleGuard } from './core/guards/role.guard';
import { Sales } from './pages/sales/sales';

export const routes: Routes = [
 	{
		path: '',
		component: Layout,
		children: [
			{ path: '', component: Home },
			{ path: 'products', component: ProductsPage },
			{ path: 'sales', component: Sales },
			{ path: 'products/:id', component: ProductDetails },
			{ path: 'cart', canActivate: [authGuard], component: CheckoutPage },	
			{ path: 'checkout', canActivate: [authGuard], component: CheckoutPage },
			{ path: 'profile', canActivate: [authGuard], component: ProfilePage }
		]
	},
	{
		path: 'login',
		component: AuthPage
	},
	{
		path: 'register',
		component: AuthPage
	},
	{
		path: 'confirmation',
		loadComponent: () => 
			import('./pages/confirmation-page/confirmation-page').then(m => m.ConfirmationPage)
	},
	{
		path: 'admin',
		component: AdminDashboardComponent,
		canActivate: [authGuard, roleGuard],
		data: { role: 'ADMIN' },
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
		component: NotFound
	}
];
