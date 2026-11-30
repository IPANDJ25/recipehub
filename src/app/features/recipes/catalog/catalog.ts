import { Component } from '@angular/core';
import { Navbar } from '../../../shared/components/navbar/navbar';
import { RouterLink } from '@angular/router';
import { RecipeService, Recipe } from '../../../core/services/recipe';



@Component({
  selector: 'app-catalog',
  imports: [Navbar, RouterLink],
  templateUrl: './catalog.html',
  styleUrl: './catalog.css',
})
export class Catalog {
 recipes: Recipe[] = [];

  constructor(private recipeService: RecipeService) {
    this.recipes = this.recipeService.getAll();
  }
}
