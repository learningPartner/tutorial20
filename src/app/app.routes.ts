import { Routes } from '@angular/router';
import { Variable } from './components/variable/variable';
import { Ngfor } from './components/ngfor/ngfor';
import { DataBinding } from './components/variable/data-binding/data-binding';
import { Signal } from './components/signal/signal';
import { NgIf } from './components/ng-if/ng-if';
import { Ngclass } from './components/ngclass/ngclass';
import { NotFound } from './components/not-found/not-found';
import { GetApi } from './components/get-api/get-api';
import { PostData } from './components/post-data/post-data';
import { Crud } from './components/crud/crud';

export const routes: Routes = [
    { path: 'variable', component: Variable },
    { path: 'data-binding', component: DataBinding },
    { path: 'signal', component: Signal },
    { path: 'ngIf', component: NgIf },
    { path: 'Ngfor', component: Ngfor },
    { path: 'ngClass', component: Ngclass },
    { path: 'get-api', component: GetApi },
     { path: 'post', component: PostData },
        { path: 'crud', component: Crud },
    {path: '**', component: NotFound}

];
