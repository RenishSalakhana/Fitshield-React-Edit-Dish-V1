import { createIngredient, buildUpdatePayload } from '../models/dishModel';
import {
    hasValidationErrors,
    validateIngredient,
    validateIngredients,
} from '../utils/ingredientValidation';
import { RESTRO_ID } from '../constants/appConstants';

// Load ingredients into editable form state.
export const setFormData = (dish) =>
    dish?.dish_variants?.normal?.full?.ingredients?.map((item) => ({ ...item })) ?? [];

// Update one field in one ingredient.
export const handleFormData = (ingredients, id, field, value) =>
    ingredients.map((item) =>
        item.id === id ? { ...item, [field]: value } : item
    );

// handles add, edit and delete.
export const handleIngredientAction = (
    ingredients,
    { mode, item, id, field, value }
) => {
    if (mode === 'add') {
        return [...ingredients, createIngredient(item)];
    }

    if (mode === 'edit') {
        if (item) {
            return ingredients.map((ingredient) =>
                ingredient.id === item.id ? { ...item } : ingredient
            );
        }

        return handleFormData(ingredients, id, field, value);
    }

    if (mode === 'delete') {
        return ingredients.filter((ingredient) => ingredient.id !== id);
    }

    return ingredients;
};

// Build the exact payload required by the assessment.
export const submitFormData = ({ dishId, ingredients }) =>
    buildUpdatePayload({ restroId: RESTRO_ID, dishId, ingredients });

export const validateFormData = (ingredients) => validateIngredients(ingredients);
export const validateSingleIngredient = (ingredient) => validateIngredient(ingredient);
export const isFormValid = (errors) => !hasValidationErrors(errors);
