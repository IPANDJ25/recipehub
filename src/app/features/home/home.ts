
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import{Navbar} from '../../shared/components/navbar/navbar'
import {RouterLink} from '@angular/router'

interface FeaturedRecipe {
  id: number;
  name: string;
  category: string;
  image: string;
  time: number;
  rating: number;
}

@Component({
  selector: 'app-home',
  imports: [FormsModule, Navbar, RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  searchTerm = '';

  featuredRecipes: FeaturedRecipe[] = [
    {
      id: 1,
      name: 'Mediterranean Salad',
      category: 'Healthy',
      image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600',
      time: 20,
      rating: 4.9,
    },
    {
      id: 2,
      name: 'Homemade Pizza',
      category: 'Italian',
      image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600',
      time: 35,
      rating: 4.8,
    },
    {
      id: 3,
      name: 'Fresh Buddha Bowl',
      category: 'Healthy',
      image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600',
      time: 25,
      rating: 4.9,
    },
    {
      id: 4,
      name: 'Berry Cheesecake',
      category: 'Dessert',
      image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=600',
      time: 50,
      rating: 5.0,
    },
  ];

  get filteredRecipes(): FeaturedRecipe[] {
    const search = this.searchTerm.toLowerCase().trim();

    if (!search) {
      return this.featuredRecipes;
    }

    return this.featuredRecipes.filter((recipe) =>
      recipe.name.toLowerCase().includes(search) ||
      recipe.category.toLowerCase().includes(search)
    );
  }
}