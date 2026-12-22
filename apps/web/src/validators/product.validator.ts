export const validateProduct = (
  name: string,
  price: number
): string | null => {

  if (name.trim().length < 3) {
    return "Product name must have at least 3 characters!";
  }

  if (price <= 0) {
    return "Price must be greater than 0!";
  }

  return null;
};