import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { FsListComponent } from './fs-list/fs-list.component';
import { DesignerComponent } from './fs-builder/designer/designer.component';
import { LoginComponent } from './login/login.component';
import { authGuard } from './auth.guard';
import { RegisterComponent } from './register/register.component';
import { DesignerFormComponent } from './fs-builder/designer/designer-form/designer-form.component';

export const routes: Routes = [
    { path: 'login', component: LoginComponent },
    { path: 'register', component: RegisterComponent },
    { path: 'home', component: HomeComponent, canActivate: [authGuard] },
    { path: 'fs-list', component: FsListComponent, canActivate: [authGuard] },
    { path: 'new-form', component: DesignerFormComponent, canActivate: [authGuard] },
    { path: 'designer/:id', component: DesignerComponent, canActivate: [authGuard] },
    { path: '', redirectTo: '/home', pathMatch: 'full' },
    { path: '**', redirectTo: '/home' }
];
