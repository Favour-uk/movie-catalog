import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MovieService } from '../../services/movie.service';
import { Movie } from '../../models/movie';

@Component({
  selector: 'app-movie-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './movie-list.html',
  styleUrl: './movie-list.scss'
})
export class MovieListComponent implements OnInit {
  allMovies: Movie[] = [];
  filteredMovies: Movie[] = [];
  errorMessage: string = '';
  selectedMovie: Movie | null = null;

  constructor(
    private movieService: MovieService,
    private cdr: ChangeDetectorRef 
  ) {}

  ngOnInit(): void {
    this.loadMovies();
    this.listenToSearch();
  }

  private loadMovies(): void {
    this.movieService.getMovies().subscribe({
      next: (data) => {
        this.allMovies = data;
        this.filteredMovies = data;
        this.cdr.detectChanges(); 
      },
      error: (err) => {
        this.errorMessage = 'Failed to load movie catalog.';
        this.cdr.detectChanges();
      }
    });
  }

  private listenToSearch(): void {
    this.movieService.searchQuery$.subscribe({
      next: (term) => {
        this.filteredMovies = this.allMovies.filter(movie => 
          movie.title.toLowerCase().includes(term.toLowerCase())
        );
        this.cdr.detectChanges();
      }
    });
  }

  openMovieDetails(movie: Movie): void {
    this.selectedMovie = movie;
    this.cdr.detectChanges(); 
  }

  closeDetails(): void {
    this.selectedMovie = null;
    this.cdr.detectChanges();
  }
}