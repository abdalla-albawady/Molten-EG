// The only file that knows where menu data comes from.
// To use a CMS/API later, replace the body of getMenu() and keep the return shape.
import data from "./products.json";

export function getMenu() {
  return data;
}
