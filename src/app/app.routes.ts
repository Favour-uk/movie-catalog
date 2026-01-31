import { Routes } from '@angular/router';
import { MovieListComponent } from './components/movie-list/movie-list'

export const routes: Routes = [
  { path: '', component: MovieListComponent }, // This sets the home page
  { path: '**', redirectTo: '' } // Redirects any weird URLs back to home
];