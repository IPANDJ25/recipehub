import { Component } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Navbar } from '../../../shared/components/navbar/navbar';
import { RecipeService, Recipe } from '../../../core/services/recipe';

@Component({
  selector: 'app-details',
  imports: [Navbar, RouterLink],
  templateUrl: './details.html',
  styleUrl: './details.css',
})
export class Details { recipe: Recipe | undefined;

  constructor(
    private route: ActivatedRoute,
    private recipeService: RecipeService
  ) {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.recipe = this.recipeService.getById(id);
  }}
