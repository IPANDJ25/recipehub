import { Component,OnInit,ChangeDetectorRef  } from '@angular/core';
import { Navbar } from '../../../shared/components/navbar/navbar';
import { RouterLink } from '@angular/router';
import { RecipeService,PersonalRecipe  } from '../../../core/services/recipe';



@Component({
  selector: 'app-catalog',
  imports: [Navbar, RouterLink],
  templateUrl: './catalog.html',
  styleUrl: './catalog.css',
})

export class Catalog implements OnInit {
  recipes: PersonalRecipe[] = [];
  loading = true;
  errorMessage = '';

 constructor(
  private recipeService: RecipeService,
  private cdr: ChangeDetectorRef
) {}

async ngOnInit(): Promise<void> {
  try {
    this.recipes = await this.recipeService.getAllPublicRecipes();
  } catch (error) {
    console.error('Error loading recipes:', error);
    this.errorMessage = 'Unable to load recipes. Please try again.';
  } finally {
    this.loading = false;
    this.cdr.detectChanges();
  }
}

}

