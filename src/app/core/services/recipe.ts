import { Injectable } from '@angular/core';
import {
  collection,
  addDoc,
  getDocs,
  getDoc,
  query,
  where,
  doc,
  updateDoc,
  deleteDoc
} from 'firebase/firestore'; import { db, } from '../firebase';
import { AuthService } from './auth';

export interface Recipe {
  id: number;
  name: string;
  category: string;
  image: string;
  time: number;
  rating: number;
  description: string;
}
export interface PersonalRecipe {
  id?: string;
  name: string;
  category: string;
  image: string;
  time: number;
  rating: number;
  description: string;
  userId: string;
  isOfficial?: boolean;
}

@Injectable({
  providedIn: 'root',
})
export class RecipeService {
  // Add a new recipe to the Firestore database
  constructor(private authService: AuthService) { }

  async addRecipe(
    recipe: Omit<PersonalRecipe, 'id' | 'userId'>
  ): Promise<string> {
    const user = this.authService.userSubjectValue;

    if (!user) {
      throw new Error('You must be logged in to add a recipe.');
    }

    const recipeData: PersonalRecipe = {
      ...recipe,
      userId: user.uid,
    };

    const docRef = await addDoc(collection(db, 'recipes'), recipeData);

    return docRef.id;
  }
  async getPublicRecipeById(id: string): Promise<PersonalRecipe | undefined> {
  const recipeRef = doc(db, 'recipes', id);
  const snapshot = await getDoc(recipeRef);

  if (!snapshot.exists()) {
    return undefined;
  }

  return {
    id: snapshot.id,
    ...snapshot.data()
  } as PersonalRecipe;
}

  async getMyRecipes(): Promise<PersonalRecipe[]> {
    const user = this.authService.userSubjectValue;

    if (!user) {
      throw new Error('You must be logged in to view your recipes.');
    }

    const recipesRef = collection(db, 'recipes');

    const q = query(
      recipesRef,
      where('userId', '==', user.uid)
    );

    const snapshot = await getDocs(q);

    return snapshot.docs.map((document) => ({
      id: document.id,
      ...document.data(),
    })) as PersonalRecipe[];
  }

  async getAllPublicRecipes(): Promise<PersonalRecipe[]> {
    const recipesRef = collection(db, 'recipes');

    const snapshot = await getDocs(recipesRef);

    return snapshot.docs.map((document) => ({
      id: document.id,
      ...document.data(),
    })) as PersonalRecipe[];
  }

  async updateRecipe(
    id: string,
    recipe: Omit<PersonalRecipe, 'id' | 'userId'>
  ): Promise<void> {
    const user = this.authService.userSubjectValue;

    if (!user) {
      throw new Error('You must be logged in to update a recipe.');
    }

    const recipeRef = doc(db, 'recipes', id);

    await updateDoc(recipeRef, {
      ...recipe,
      userId: user.uid,
    });
  }

  async deleteRecipe(id: string): Promise<void> {
    const user = this.authService.userSubjectValue;

    if (!user) {
      throw new Error('You must be logged in to delete a recipe.');
    }

    const recipeRef = doc(db, 'recipes', id);

    await deleteDoc(recipeRef);
  }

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