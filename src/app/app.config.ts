import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { provideStore,provideState } from '@ngrx/store';
import { provideStoreDevtools } from '@ngrx/store-devtools';
import { employeesReducer } from './state/employees.reducer';


export const appConfig: ApplicationConfig = {
  providers: [provideZoneChangeDetection({ eventCoalescing: true }), provideRouter(routes), 
    provideAnimationsAsync(),
     provideStore(),
     provideState({
      name:'employeeRecords',
      reducer:employeesReducer
     }),
    provideStoreDevtools({ maxAge: 25, logOnly: false})
  ]
};
