import { Routes } from '@angular/router';

export const routes: Routes = [
  // Default route
  {
    path: '',
    loadComponent: () =>
      import('./layout/layout.component/layout.component').then((m) => m.LayoutComponent),
    children: [
      {
        path: '',
        loadComponent: () => import('./pages/task-page/task-page').then((p) => p.TaskPage),
      },

      {
        path: 'details/:id',
        loadComponent: () =>
          import('./pages/task-detail-page/task-detail-page').then((p) => p.TaskDetailPage),
      },
    ],
  },

  // {
  //     path: '',
  //     loadComponent : () => import('./layout/layout.component/layout.component').then(m => m.LayoutComponent)
  // },

  // {
  //     path:"Anurag",
  //     loadComponent:()=> import('./pages/task-page/task-page').then(a=>a.TaskPage)
  // },

  {
    path: '**',
    redirectTo: '',
  },
];
