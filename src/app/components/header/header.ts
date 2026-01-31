import { Component } from '@angular/core';
import { MovieService } from '../../services/movie.service';

@Component({
  selector: 'app-header',
  standalone: true,
  templateUrl: './header.html',
  styleUrl: './header.scss'
})
export class HeaderComponent {
  constructor(private movieService: MovieService) {}

  onSearch(event: any) {
    const term = event.target.value;
    this.movieService.updateSearchTerm(term); // Send the typing to the service
  }
}