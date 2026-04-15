# User Guide - Stock Management System

## Table of Contents
1. [Getting Started](#getting-started)
2. [Login](#login)
3. [Dashboard](#dashboard)
4. [Managing Pieces](#managing-pieces)
5. [Searching for Pieces](#searching-for-pieces)
6. [Stock Alerts](#stock-alerts)
7. [Troubleshooting](#troubleshooting)

## Getting Started

The Stock Management System is a web application designed to help small businesses manage their spare parts inventory efficiently.

### System Requirements
- Modern web browser (Chrome, Firefox, Safari, Edge)
- Internet connection
- JavaScript enabled

## Login

### First Time Access
1. Open the application in your web browser
2. If you don't have an account, click "S'inscrire" (Register)
3. Fill in your email, username, and password
4. Click "S'inscrire" to create your account

### Logging In
1. Enter your email address
2. Enter your password
3. Click "Se connecter" (Login)
4. You'll be redirected to the dashboard

### Password Requirements
- Minimum 6 characters
- Must be entered correctly (case-sensitive)

## Dashboard

The dashboard is your main hub for managing inventory.

### Dashboard Layout
- **Navigation Bar**: Shows application name and logout button
- **Sidebar**: Quick access menu for main functions
- **Main Content Area**: Displays pieces list and search functionality

### Sidebar Menu Items
- **Ajouter une pièce** (Add a piece): Create new parts
- **Consulter les pièces** (View pieces): Browse all parts
- **Alertes** (Alerts): View stock alerts
- **Rapports** (Reports): View inventory reports

## Managing Pieces

### Adding a Piece
1. Click "Ajouter une pièce" in the sidebar (or Dashboard menu)
2. Fill in the form:
   - **Nom** (Name): Name of the part (required)
   - **Description**: Detailed description (optional)
   - **Quantité** (Quantity): Current stock quantity (required)
   - **Quantité minimale** (Min Quantity): Alert threshold for low stock (required)
   - **Quantité maximale** (Max Quantity): Overstocking threshold (required)
   - **Catégorie** (Category): Choose from predefined categories (required)
3. Click "Sauvegarder" (Save)

### Viewing All Pieces
1. Go to Dashboard or click "Consulter les pièces"
2. The piece list displays all parts with:
   - Part name
   - Description
   - Current quantity
   - Min/Max thresholds
   - Category
   - Stock status (OK, LOW, OVERSTOCKED)
   - Action buttons

### Editing a Piece
1. In the piece list, click the "Modifier" (Edit) button for the piece
2. Update the required information
3. Click "Sauvegarder" (Save)

### Deleting a Piece
1. In the piece list, click the "Supprimer" (Delete) button
2. Confirm the deletion in the popup dialog
3. The piece will be removed from inventory

## Searching for Pieces

### Using the Search Bar
1. Enter a search term in the search input field
2. (Optional) Select a category from the dropdown
3. Click "Rechercher" (Search)
4. Results will appear below the search bar

### Search Options
- **Search by Name**: Type the part name (partial matches work)
- **Search by Category**: Select from dropdown (Moteur, Électronique, Hydraulique, Mécanique, Autre)
- **Combined Search**: Use both name and category for precise results

### Resetting Search
Click "Réinitialiser" (Reset) to clear search and return to full list

## Stock Alerts

### Understanding Stock Status

**Three status types are displayed:**

- **OK (Green)**: Stock level is optimal
  - Quantity is between minimum and maximum thresholds
  
- **LOW (Orange)**: Stock running low
  - Current quantity is below the minimum threshold
  - Action recommended: Order more parts
  
- **OVERSTOCKED (Red)**: Too much inventory
  - Current quantity exceeds maximum threshold
  - Action recommended: Review purchasing strategy

### Viewing Alerts
1. Click "Alertes" in the sidebar
2. View all parts with LOW or OVERSTOCKED status
3. Each alert shows:
   - Part name and description
   - Current quantity
   - Min/Max thresholds
   - Alert type

### Managing Alerts
- **For LOW stock**: Edit the piece and increase quantity
- **For OVERSTOCKED**: Edit the piece and reduce quantity or increase max threshold

## Troubleshooting

### I forgot my password
- Currently, password reset is not implemented
- Contact system administrator
- Note: Save your password securely

### I can't login
- Verify email address is correct (case-sensitive)
- Verify password is correct (case-sensitive)
- Ensure account has been registered
- Check internet connection

### I can't add a piece
- Ensure all required fields are filled (marked with *)
- Verify quantity values are numbers
- Ensure category is selected
- Check that you're logged in

### Search doesn't return results
- Try searching with fewer or different keywords
- Ensure the category is correctly selected
- Try resetting the search filters
- Check that pieces matching your criteria exist

### Part quantities look wrong
- Verify you've saved changes properly (check success message)
- Refresh the page to ensure updated data is displayed
- Delete and re-create the part if needed

## Tips for Effective Inventory Management

1. **Set realistic thresholds**: Min/Max quantities should reflect actual needs
2. **Regular monitoring**: Check alerts regularly to prevent stockouts
3. **Update quantities**: Keep quantities accurate for reliable alerts
4. **Use categories**: Organize parts by category for easier management
5. **Search efficiently**: Use specific names or categories for better results
6. **Review reports**: Check reports regularly for inventory trends

## Keyboard Shortcuts
- No keyboard shortcuts currently configured
- Future versions may include shortcuts

## Support
For technical issues or feature requests, contact:
- Email: support@stockmanagement.com
- Response time: During business hours
