import validationRules from "../validation/validation.json";

export const validateFormField = (
  fieldName: string,
  value: any,
  rulesKey: string
): string => {
  const rules = (validationRules as Record<string, any>)[rulesKey]?.[fieldName];
  if (!rules) return "";

  // Required
  if (rules.required) {
    if (Array.isArray(value)) {
      if (value.length === 0) {
        return rules.Message || `${fieldName.charAt(0).toUpperCase() + fieldName.slice(1)} is required.`;
      }
    } else if (!value || value.toString().trim() === "") {
      return rules.Message || `${fieldName.charAt(0).toUpperCase() + fieldName.slice(1)} is required.`;
    }
  }

  // Min length
  if (rules.minLength && typeof value === "string" && value.length < rules.minLength) {
    return rules.Message || `${fieldName.charAt(0).toUpperCase() + fieldName.slice(1)} must be at least ${rules.minLength} characters.`;
  }

  // Max length
  if (rules.maxLength && typeof value === "string" && value.length > rules.maxLength) {
    return rules.Message || `${fieldName.charAt(0).toUpperCase() + fieldName.slice(1)} cannot exceed ${rules.maxLength} characters.`;
  }

  // Pattern check
  if (rules.pattern && typeof value === "string") {
    const regex = new RegExp(rules.pattern);
    if (!regex.test(value)) {
      return rules.Message || `Invalid ${fieldName}.`;
    }
  }

  // Allowed options (like gender or priority)
  if (rules.allowed && !rules.allowed.includes(value)) {
    return rules.Message || `Invalid ${fieldName}.`;
  }

  // DOB check (age >= 18)
  if (rules.validate === "age>=18") {
    const birthDate = new Date(value);
    const today = new Date();
    const age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    const dayDiff = today.getDate() - birthDate.getDate();
    const actualAge = monthDiff > 0 || (monthDiff === 0 && dayDiff >= 0) ? age : age - 1;

    if (isNaN(birthDate.getTime())) {
      return rules.Message || "Please select a valid date of birth.";
    }
    if (actualAge < 18) {
      return rules.Message || "You must be at least 18 years old.";
    }
  }

  // Due date check (date >= today)
  if (rules.validate === "date>=today") {
    const inputDate = new Date(value);
    const today = new Date();
    today.setHours(0, 0, 0, 0); // remove time portion
    if (isNaN(inputDate.getTime())) {
      return rules.Message || "Please select a valid date.";
    }
    if (inputDate < today) {
      return rules.Message || "Due date cannot be in the past.";
    }
  }

  return "";
};

export const validateForm = (formData: any, rulesKey: string): any => {
  const rules = (validationRules as Record<string, any>)[rulesKey];
  const errors: { [key: string]: string } = {};

  if (!rules) return errors;

  Object.keys(rules).forEach((field) => {
    const error = validateFormField(field, formData[field], rulesKey);
    if (error) errors[field] = error;
  });

  return errors;
};
