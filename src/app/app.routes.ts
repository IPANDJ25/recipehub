import { Routes } from '@angular/router';
import { Home } from './features/home/home'
import { Catalog } from './features/recipes/catalog/catalog'

export const routes: Routes = [
    {
        path: '',
        component: Home
    },
    {
        path: 'recipes',
        component: Catalog
    }, {
        path: '**',
        redirectTo: '',
    },
];
