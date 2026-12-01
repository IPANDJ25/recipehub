
import { Component, OnInit } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { Navbar } from '../../../shared/components/navbar/navbar';
import { RecipeService } from '../../../core/services/recipe';

@Component({
  selector: 'app-create',
  imports: [ReactiveFormsModule, Navbar],
  templateUrl: './create.html',
  styleUrl: './create.css',
})
export class Create implements OnInit {
  loading = false;
  errorMessage = '';
  recipeId: string | null = null;

  recipeForm;

  constructor(
    private fb: FormBuilder,
    private recipeService: RecipeService,
    private router: Router,
    private route: ActivatedRoute
  ) {
    this.recipeForm = this.fb.nonNullable.group({
      name: ['', Validators.required],
      category: ['', Validators.required],
      image: ['', Validators.required],
      time: [30, [Validators.required, Validators.min(1)]],
      rating: [5, [Validators.required, Validators.min(1), Validators.max(5)]],
      description: ['', [Validators.required, Validators.minLength(10)]],
    });
  }

  ngOnInit(): void {
    this.recipeId = this.route.snapshot.paramMap.get('id');

    if (this.recipeId) {
      this.loadRecipe();
    }
  }

  async loadRecipe(): Promise<void> {
    try {
      const recipes = await this.recipeService.getMyRecipes();
      const recipe = recipes.find(item => item.id === this.recipeId);

      if (!recipe) {
        this.errorMessage = 'Recipe not found.';
        return;
      }

      this.recipeForm.patchValue({
        name: recipe.name,
        category: recipe.category,
        image: recipe.image,
        time: recipe.time,
        rating: recipe.rating,
        description: recipe.description,
      });
    } catch (error) {
      console.error('Error loading recipe:', error);
      this.errorMessage = 'Unable to load recipe.';
    }
  }

  async onSubmit(): Promise<void> {
    if (this.recipeForm.invalid) {
      this.recipeForm.markAllAsTouched();
      return;
    }

    try {
      this.loading = true;
      this.errorMessage = '';

      const recipeData = this.recipeForm.getRawValue();

      if (this.recipeId) {
        await this.recipeService.updateRecipe(this.recipeId, recipeData);
      } else {
        await this.recipeService.addRecipe(recipeData);
      }

      await this.router.navigate(['/dashboard']);
    } catch (error) {
      console.error('Error saving recipe:', error);
      this.errorMessage = 'Something went wrong. Please try again.';
    } finally {
      this.loading = false;
    }
  }
}
