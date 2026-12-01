import { Routes } from '@angular/router';
import { Home } from './features/home/home';
import { Catalog } from './features/recipes/catalog/catalog';
import { Details } from './features/recipes/details/details';
import { Register } from './features/auth/register/register';
import { Login } from './features/auth/login/login';
import { Dashboard } from './features/dashboard/dashboard';
import { authGuard } from './core/guards/auth-guard';
import { guestGuard } from './core/guards/guest-guard';
import { Create } from './features/recipes/create/create';
export const routes: Routes = [
    {
        path: '',
        component: Home
    },
    {
        path: 'recipes',
        component: Catalog
    },
    {
        path: 'dashboard',
        component: Dashboard,
        canActivate: [authGuard],
    },
    {
        path: 'recipes/create',
        component: Create,
        canActivate: [authGuard]
    },
    {
        path: 'recipes/edit/:id',
        component: Create,
        canActivate: [authGuard]
    },

    {
        path: 'recipes/:id',
        component: Details
    },
    {
        path: 'register',
        component: Register,
        canActivate: [guestGuard]
    },
    {
        path: 'login',
        component: Login,
        canActivate: [guestGuard]
    },
    {
        path: '**',
        redirectTo: '',
    },
];
