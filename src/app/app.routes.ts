import { Routes } from '@angular/router';

import { Home } from './features/home/home';
import { Productos } from './features/productos/productos';
import { Acerca } from './features/acerca/acerca';
import { Login } from './features/login/login';
import { CatalogoApi } from './features/catalogo-api/catalogo-api';
import { Pagina404 } from './shared/pagina-404/pagina-404';

import { authGuard } from './guards/auth.guard';

export const routes: Routes = [

  // Ruta inicial (pública)
  { path: '', component: Home },

  // Rutas protegidas
  { path: 'productos', component: Productos, canActivate: [authGuard] },
  { path: 'catalogo-api', component: CatalogoApi, canActivate: [authGuard] },

  // Rutas públicas
  { path: 'login', component: Login },
  { path: 'acerca', component: Acerca },
  { path: 'nosotros', component: Acerca },

  // 404
  { path: '**', component: Pagina404 }

];

