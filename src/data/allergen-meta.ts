export type AllergenCategory = 'eu14' | 'condition' | 'seeds_grains' | 'veg_fruit_other';

export const ALLERGEN_IDS = [
  'peanut',
  'treenut',
  'milk',
  'egg',
  'gluten',
  'fish',
  'crustacean',
  'mollusc',
  'soy',
  'sesame',
  'mustard',
  'celery',
  'lupin',
  'sulphite',
  'celiac',
  'lactose',
  'coconut',
  'corn',
  'legumes',
  'seeds',
  'allium',
  'nightshade',
  'kiwi',
  'latex_fruits',
  'citrus',
  'berries',
  'msg',
  'alcohol',
] as const;

export type AllergenId = (typeof ALLERGEN_IDS)[number];

export const TREE_NUT_IDS = [
  'walnut',
  'almond',
  'hazelnut',
  'cashew',
  'pistachio',
  'pecan',
  'brazil_nut',
  'macadamia',
  'pine_nut',
] as const;

export type TreeNutId = (typeof TREE_NUT_IDS)[number];

/**
 * Umbrella / group allergens that encompass distinct sub-species allergies,
 * mapped to the indices of their individual species entries inside `locale.allergens[id].tags`.
 * (`treenut` uses dedicated `TREE_NUT_IDS` + custom nut support.)
 */
export const UMBRELLA_TAG_ALLERGEN_SPECIES = {
  crustacean: [0, 1, 2],
  mollusc: [0, 1, 2, 3],
  legumes: [0, 1, 2, 3],
  seeds: [0, 1, 2],
  allium: [0, 1, 2],
  nightshade: [0, 1, 2, 3],
  latex_fruits: [0, 1, 2],
  citrus: [0, 1],
  berries: [0, 1],
} as const;

export type UmbrellaTagAllergenId = keyof typeof UMBRELLA_TAG_ALLERGEN_SPECIES;

export function isUmbrellaTagAllergen(id: AllergenId): id is UmbrellaTagAllergenId {
  return id in UMBRELLA_TAG_ALLERGEN_SPECIES;
}

export const KITCHEN_RULE_IDS = [
  'clean_surfaces',
  'separate_utensils',
  'separate_oil',
  'clean_blender_grill',
  'check_sauces',
  'avoid_crumbs',
] as const;

export type KitchenRuleId = (typeof KITCHEN_RULE_IDS)[number];

export const SEVERITY_LEVELS = ['anaphylaxis', 'severe', 'intolerance'] as const;
export type SeverityLevel = (typeof SEVERITY_LEVELS)[number];

export interface AllergenMeta {
  id: AllergenId;
  category: AllergenCategory;
  slug: string;
  featuredSeo?: boolean;
}

export const ALLERGEN_META: AllergenMeta[] = [
  { id: 'peanut', category: 'eu14', slug: 'peanut-allergy-card', featuredSeo: true },
  { id: 'treenut', category: 'eu14', slug: 'tree-nut-allergy-card', featuredSeo: true },
  { id: 'milk', category: 'eu14', slug: 'milk-dairy-allergy-card', featuredSeo: true },
  { id: 'egg', category: 'eu14', slug: 'egg-allergy-card', featuredSeo: true },
  { id: 'gluten', category: 'eu14', slug: 'gluten-wheat-allergy-card', featuredSeo: true },
  { id: 'fish', category: 'eu14', slug: 'fish-allergy-card', featuredSeo: true },
  { id: 'crustacean', category: 'eu14', slug: 'shellfish-crustacean-allergy-card', featuredSeo: true },
  { id: 'mollusc', category: 'eu14', slug: 'mollusc-allergy-card', featuredSeo: true },
  { id: 'soy', category: 'eu14', slug: 'soy-allergy-card', featuredSeo: true },
  { id: 'sesame', category: 'eu14', slug: 'sesame-allergy-card', featuredSeo: true },
  { id: 'mustard', category: 'eu14', slug: 'mustard-allergy-card', featuredSeo: true },
  { id: 'celery', category: 'eu14', slug: 'celery-allergy-card', featuredSeo: true },
  { id: 'lupin', category: 'eu14', slug: 'lupin-allergy-card', featuredSeo: true },
  { id: 'sulphite', category: 'eu14', slug: 'sulphite-allergy-card', featuredSeo: true },
  { id: 'celiac', category: 'condition', slug: 'celiac-disease-gluten-free-card', featuredSeo: true },
  { id: 'lactose', category: 'condition', slug: 'lactose-intolerance-card', featuredSeo: true },
  { id: 'coconut', category: 'seeds_grains', slug: 'coconut-allergy-card' },
  { id: 'corn', category: 'seeds_grains', slug: 'corn-maize-allergy-card' },
  { id: 'legumes', category: 'seeds_grains', slug: 'legumes-chickpea-lentil-allergy-card' },
  { id: 'seeds', category: 'seeds_grains', slug: 'sunflower-poppy-seeds-allergy-card' },
  { id: 'allium', category: 'veg_fruit_other', slug: 'garlic-onion-allergy-card' },
  { id: 'nightshade', category: 'veg_fruit_other', slug: 'nightshade-tomato-potato-allergy-card' },
  { id: 'kiwi', category: 'veg_fruit_other', slug: 'kiwi-allergy-card' },
  { id: 'latex_fruits', category: 'veg_fruit_other', slug: 'banana-avocado-allergy-card' },
  { id: 'citrus', category: 'veg_fruit_other', slug: 'citrus-allergy-card' },
  { id: 'berries', category: 'veg_fruit_other', slug: 'strawberry-berry-allergy-card' },
  { id: 'msg', category: 'veg_fruit_other', slug: 'msg-sensitivity-card' },
  { id: 'alcohol', category: 'veg_fruit_other', slug: 'alcohol-allergy-card' },
];

export const FEATURED_SEO_ALLERGENS = ALLERGEN_META.filter((a) => a.featuredSeo);

export function getAllergenMeta(id: AllergenId): AllergenMeta {
  return ALLERGEN_META.find((a) => a.id === id) || ALLERGEN_META[0];
}
