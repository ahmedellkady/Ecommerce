// ─────────────────────────────────────────────────────────────────────────────
// Category models — matches Category.js model + categoryRouts.js
//
// GET    /categories/      no token required
// GET    /categories/:id   no token required
// POST   /categories/      requires ADMIN token  — body: { name, slug }
// PATCH  /categories/:id   requires ADMIN token  — body: { name?, slug? }
// DELETE /categories/:id   requires ADMIN token
// ─────────────────────────────────────────────────────────────────────────────

/** Category document as returned by backend */
export interface ICategory {
  _id: string;
  name: string;
  slug: string;
  createdAt: string;
  updatedAt: string;
}

/** POST /categories/ — both name and slug are required by the schema */
export interface CreateCategoryPayload {
  name: string;
  /** URL-friendly identifier, e.g. "mens-clothing" */
  slug: string;
}

/** PATCH /categories/:id — both fields are optional for a partial update */
export interface UpdateCategoryPayload {
  name?: string;
  slug?: string;
}
