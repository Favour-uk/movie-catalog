import { ApplicationConfig, provideZonelessChangeDetection } from '@angular/core'; // Remove 'Experimental'
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZonelessChangeDetection(), // Use the official name here too
    provideRouter(routes),
    provideHttpClient()
  ]
};