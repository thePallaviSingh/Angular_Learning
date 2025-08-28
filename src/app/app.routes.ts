import { Routes } from '@angular/router';
export const routes: Routes = [
    {
        path: 'auth',
        loadChildren: () => import('./Auth/auth.module').then(m => m.AuthModule)
    },
    {
        path: 'common',
        loadChildren: () => import('./common/common.module').then(m => m.CommonFeatureModule)
    },
    {
        path:"page",
        loadChildren: () => import('./pages/pages.module').then(m => m.PagesModule)
    }
];
