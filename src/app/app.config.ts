import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { provideStore,provideState } from '@ngrx/store';
import { provideStoreDevtools } from '@ngrx/store-devtools';
import { employeesReducer } from './state/employees.reducer';
import { provideEffects } from '@ngrx/effects';
import { EmployeesRecordsEffects } from './state/employees-records.effects';
import { provideHttpClient } from '@angular/common/http';


export const appConfig: ApplicationConfig = {
  providers: [provideZoneChangeDetection({ eventCoalescing: true }), provideRouter(routes), 
    provideHttpClient(),
    provideAnimationsAsync(),
     provideStore(),
     provideEffects(EmployeesRecordsEffects),
     provideState({
      name:'employees',
      reducer:employeesReducer
     }),
    provideStoreDevtools({ maxAge: 25, logOnly: false})
  ]
};
