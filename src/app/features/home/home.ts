import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Navbar } from '../../shared/components/navbar/navbar';
import { RouterLink } from '@angular/router';
import { RecipeService, PersonalRecipe } from '../../core/services/recipe';

@Component({
  selector: 'app-home',
  imports: [FormsModule, Navbar, RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit {
  searchTerm = '';
  featuredRecipes: PersonalRecipe[] = [];
  loading = true;
  errorMessage = '';
  allRecipes: PersonalRecipe[] = [];
  constructor(
    private recipeService: RecipeService,
    private cdr: ChangeDetectorRef
  ) { }

  async ngOnInit(): Promise<void> {
    try {
      this.allRecipes = await this.recipeService.getAllPublicRecipes();

      this.featuredRecipes = this.allRecipes
        .filter(recipe => recipe.isOfficial === true)
        .slice(0, 4);
    } catch (error) {
      console.error('Error loading featured recipes:', error);
      this.errorMessage = 'Unable to load featured recipes.';
    } finally {
      this.loading = false;
      this.cdr.detectChanges();
    }
  }

  get filteredRecipes(): PersonalRecipe[] {
  const search = this.searchTerm.toLowerCase().trim();

  if (!search) {
    return this.featuredRecipes;
  }

  return this.allRecipes.filter(recipe =>
    recipe.name.toLowerCase().includes(search) ||
    recipe.category.toLowerCase().includes(search)
  );
}
}