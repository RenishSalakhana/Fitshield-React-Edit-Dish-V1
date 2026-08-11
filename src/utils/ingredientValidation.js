import { INGREDIENT_NAME_PATTERN, VALIDATION_MESSAGES } from "../constants/validationRules";


// Validate one ingredient and return only its errors | 11-08-2026 Renish Salakhana
export const validateIngredient = (ingredient) => {
    const errors = {};
    const name = String(ingredient.name ?? '').trim();
    const quantity = Number(ingredient.quantity);

    if (!name) {
        errors.name = VALIDATION_MESSAGES.NAME_REQUIRED;
    } else if (!INGREDIENT_NAME_PATTERN.test(name)) {
        errors.name = VALIDATION_MESSAGES.NAME_INVALID;
    }

    if (ingredient.quantity === '' || ingredient.quantity === null || ingredient.quantity === undefined) {
        errors.quantity = VALIDATION_MESSAGES.QUANTITY_REQUIRED;
    } else if (!Number.isFinite(quantity) || quantity <= 0) {
        errors.quantity = VALIDATION_MESSAGES.QUANTITY_INVALID;
    }

    return errors;
};

// Validate all rows before saving | 11-08-2026 Renish Salakhana
export const validateIngredients = (ingredients) =>
    Object.fromEntries(
        ingredients.map((ingredient) => [ingredient.id, validateIngredient(ingredient)])
    );

export const hasValidationErrors = (errors) =>
    Object.values(errors).some(
        (fieldErrors) => Object.keys(fieldErrors).length > 0
    );
