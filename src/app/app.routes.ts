import { Routes } from '@angular/router';
import { Home } from './features/home/home';
import { Catalog } from './features/recipes/catalog/catalog';
import {Details} from './features/recipes/details/details';
import { Register } from './features/auth/register/register';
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
        path: 'recipes/:id',
        component: Details
    },
    {
    path: 'register',
    component: Register
  },
    {
        path: '**',
        redirectTo: '',
    },
];
