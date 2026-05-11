import { Component } from '@angular/core';

@Component({
  selector: 'app-theme',
  imports: [],
  templateUrl: './theme.html',
  styleUrl: './theme.scss',
  standalone : true
})
export class Theme {
  constructor() {}

  setTheme(theme: 'pink' | 'purple' | 'blue') {
    document.body.classList.remove('theme-pink', 'theme-purple', 'theme-blue');
    document.body.classList.add(`theme-${theme}`);
  }
}
