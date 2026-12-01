import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Navbar } from '../../../shared/components/navbar/navbar';
import { RecipeService, PersonalRecipe } from '../../../core/services/recipe';

@Component({
  selector: 'app-details',
  imports: [Navbar, RouterLink],
  templateUrl: './details.html',
  styleUrl: './details.css',
})
export class Details implements OnInit {
  recipe: PersonalRecipe | undefined;
  loading = true;
  errorMessage = '';

  constructor(
    private route: ActivatedRoute,
    private recipeService: RecipeService,
    private cdr: ChangeDetectorRef
  ) {}

  async ngOnInit(): Promise<void> {
    const id = this.route.snapshot.paramMap.get('id');

    if (!id) {
      this.errorMessage = 'Invalid recipe ID.';
      this.loading = false;
      return;
    }

    try {
      this.recipe = await this.recipeService.getPublicRecipeById(id);

      if (!this.recipe) {
        this.errorMessage = 'Recipe not found.';
      }
    } catch (error) {
      console.error('Error loading recipe:', error);
      this.errorMessage = 'Unable to load recipe. Please try again.';
    } finally {
      this.loading = false;
      this.cdr.detectChanges();
    }
  }
}
