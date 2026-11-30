import { Routes } from '@angular/router';
import { Home } from './features/home/home';
import { Catalog } from './features/recipes/catalog/catalog';
import {Details} from './features/recipes/details/details';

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
        path: '**',
        redirectTo: '',
    },
];
