# RecipeHub

RecipeHub is an Angular Single Page Application for discovering, creating, and managing recipes. Users can browse public recipes, register or log in, and manage their own recipe collections.

## Technologies Used

- Angular 21
- TypeScript
- Firebase Authentication
- Cloud Firestore
- RxJS
- HTML and CSS

## Installation and Setup

### Requirements

- Node.js
- npm
- Angular CLI

### Install dependencies

```bash
npm install
```

### Firebase configuration

The application uses Firebase Authentication and Cloud Firestore.

To run the project, configure your own Firebase project and add the Firebase configuration in:

`src/app/core/firebase.ts`

Enable Email/Password authentication and create a Cloud Firestore database.

### Start the development server

```bash
ng serve
```

Open your browser at:

`http://localhost:4200/`

## Functional Guide

### 1. Home Page

- View featured official recipes.
- Search recipes by name or category.
- Search across all public recipes, including user-created recipes.
- Navigate to the recipe catalog and recipe details.

### 2. Recipe Catalog

- Browse all publicly available recipes.
- View recipe images, categories, ratings, and preparation times.
- Select a recipe to open its details page.

### 3. Recipe Details

- View detailed information about a selected recipe.
- Recipes are loaded dynamically from Cloud Firestore.
- Display an appropriate message when a recipe cannot be found.

### 4. User Registration

- Create an account using an email address and password.
- Form validation provides feedback for invalid input.
- Successfully registered users can access their personal dashboard.

### 5. User Login and Logout

- Log in using registered credentials.
- Firebase Authentication manages the authentication state.
- The user session persists after refreshing the application.
- Users can log out from the navigation bar.

### 6. Dashboard

- Access the personal area after logging in.
- View recipes created by the currently authenticated user.
- Create new recipes.
- Edit existing personal recipes.
- Delete personal recipes.

### 7. Recipe Management (CRUD)

Authenticated users can perform the following operations on their own recipes:

- **Create:** Add a recipe with a name, category, image, preparation time, rating, and description.
- **Read:** View personal recipes in the Dashboard and public recipes in the Catalog.
- **Update:** Edit an existing personal recipe.
- **Delete:** Remove a personal recipe.

Firestore security rules restrict recipe modifications to their owners. Official recipes are publicly readable but cannot be modified or deleted by regular users.

## Application Routes

| Route | Description | Access |
|---|---|---|
| `/` | Home page | Public |
| `/recipes` | Recipe catalog | Public |
| `/recipes/:id` | Recipe details | Public |
| `/login` | User login | Guests |
| `/register` | User registration | Guests |
| `/dashboard` | Personal dashboard | Authenticated users |
| `/recipes/create` | Create a recipe | Authenticated users |
| `/recipes/edit/:id` | Edit a recipe | Authenticated users |

## Angular Concepts

The project uses:

- **Components** to organize the application into reusable UI sections.
- **Services** to separate authentication and recipe management logic.
- **Angular Router** for navigation and parameterized routes.
- **Route Guards** to protect private pages.
- **Reactive Forms** and validation for recipe creation and editing.
- **Interfaces** to define recipe data structures.
- **Lifecycle Hooks** such as `OnInit`.
- **RxJS Observables** and operators to manage authentication state and asynchronous operations.
- **AsyncPipe** to subscribe to observable data in templates.
- **ChangeDetectorRef** to update the view after asynchronous data loading.

## Data and Security

RecipeHub uses Cloud Firestore to store recipe documents.

- Public recipes can be viewed without authentication.
- Authenticated users can create recipes.
- Users can update and delete only their own recipes.
- Firebase Authentication manages user accounts and sessions.
- Firestore Security Rules enforce data access restrictions.

## Building the Project

```bash
ng build
```

The production build is generated in the `dist/` directory.

## Running Tests

```bash
ng test
```
