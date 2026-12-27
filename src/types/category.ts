export interface Category {
  _id: string;
  name?: string;
  category?: string;
}

export interface CategoriesResponse {
  categories: Category[];
}
