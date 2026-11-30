import { Injectable } from '@angular/core';

export interface Recipe {
  id: number;
  name: string;
  category: string;
  image: string;
  time: number;
  rating: number;
  description: string;
}

@Injectable({
  providedIn: 'root',
})
export class RecipeService {
  private recipes: Recipe[] = [
    {
      id: 1,
      name: 'Mediterranean Salad',
      category: 'Healthy',
      image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600',
      time: 25,
      rating: 4.9,
      description: 'A fresh and colorful Mediterranean salad.',
    },
    {
      id: 2,
      name: 'Homemade Pizza',
      category: 'Italian',
      image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600',
      time: 35,
      rating: 4.8,
      description: 'Classic homemade pizza with fresh ingredients.',
    },
    {
      id: 3,
      name: 'Fresh Buddha Bowl',
      category: 'Healthy',
      image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600',
      time: 25,
      rating: 4.9,
      description: 'A nutritious bowl full of fresh vegetables.',
    },
    {
      id: 4,
      name: 'Berry Cheesecake',
      category: 'Dessert',
      image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=600',
      time: 50,
      rating: 5.0,
      description: 'A delicious cheesecake with fresh berries.',
    },
  ];

  getAll(): Recipe[] {
    return this.recipes;
  }

  getById(id: number): Recipe | undefined {
    return this.recipes.find((recipe) => recipe.id === id);
  }
}