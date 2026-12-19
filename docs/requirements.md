# CookShare Requirements

## Features
1. Register and log in
2. Create and manage profile
3. Publish recipes
4. Upload multiple recipe images
5. Edit and delete own recipes
6. Explore recipes by other users
7. Search by recipe name and by available ingredients
8. Filter by category, cuisine, cooking time and difficulty
9. Like and comment on recipes
10. Save recipes to Favourites
11. Follow other creators
12. View public profiles
13. Scale ingredient quantities by serving size
14. Weekly meal planner (breakfast, lunch, dinner)
15. Generate shopping lists from selected recipes
16. Merge duplicate ingredients when units are compatible
17. Mark shopping list items as purchased
18. Personal dashboard with recipe statistics

## Product decisions
- Explore has one search input with a Recipes / Ingredients toggle. The placeholder changes with the mode. The mode and query live in the URL.
- Featured = most liked published recipes in the last 7 days.
- Popular = most liked published recipes of all time.
- Only published recipes appear on public pages.
- Recipe cards show the category tag only. Cuisine and difficulty appear on Recipe Details and as Explore filters.
- Category names come only from the `categories` table (homepage tiles, card tags, filters).
- Heart = like/unlike with a visible count. Bookmark = save/unsave to Favourites. They are separate actions with separate tables.
- Public browsing is allowed. Protected actions redirect to Login, then return the user to the original page.
- No sample data, dummy users or mock APIs anywhere in the project.

## Design
- Fonts: Playfair Display (headings, recipe titles), DM Sans (everything else)
- Colours: canvas #FFF8F0, surface #F8EBDD, primary #E9823A, primary-dark #C9682B, primary-light #F4B183, ink #3B2A20, ink-muted #806F62, line #EADDCF
- Pages: Home, About, Explore, Recipe Details, Login/Register, Create/Edit Recipe, Profile (own and public), Dashboard, Favourites, Meal Planner, Shopping List, Settings