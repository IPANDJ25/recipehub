import { Component,  OnInit,ChangeDetectorRef  } from '@angular/core';
import { Navbar } from '../../shared/components/navbar/navbar';
import { RecipeService, PersonalRecipe } from '../../core/services/recipe';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  imports: [Navbar, RouterLink],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard implements OnInit {
  recipes: PersonalRecipe[] = [];
  loading = true;
  errorMessage = '';

  constructor(private recipeService: RecipeService, private cdr: ChangeDetectorRef) {}

  ngOnInit(): void {
    this.loadRecipes();
  }

  async loadRecipes(): Promise<void> {
  try {
    console.log('1. Loading recipes started');
    console.log('2. Current user:', this.recipeService);

    this.loading = true;
    this.recipes = await this.recipeService.getMyRecipes();

    console.log('3. Recipes loaded:', this.recipes);

  } catch (error) {
    console.error('Error loading recipes:', error);
    this.errorMessage = 'Unable to load your recipes. Please try again.';
  } finally {
    this.loading = false;
    console.log('4. Loading finished');
    this.cdr.detectChanges();
  }
}
async deleteRecipe(id: string): Promise<void> {
  const confirmed = confirm('Are you sure you want to delete this recipe?');

  if (!confirmed) {
    return;
  }

  try {
    await this.recipeService.deleteRecipe(id);

    this.recipes = this.recipes.filter(
      recipe => recipe.id !== id
    );
  } catch (error) {
    console.error('Error deleting recipe:', error);
    this.errorMessage = 'Unable to delete recipe. Please try again.';
  }
}
}
