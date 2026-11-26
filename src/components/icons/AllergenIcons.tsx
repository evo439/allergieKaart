import React from 'react';
import {
  AlertTriangle,
  Ban,
  Bean,
  Citrus,
  Cookie,
  Droplet,
  Egg,
  Fish,
  Flame,
  Flower2,
  GlassWater,
  Leaf,
  Milk,
  Nut,
  Shell,
  ShieldAlert,
  Shrimp,
  Sparkles,
  UtensilsCrossed,
  Wheat,
} from 'lucide-react';
import type { AllergenId, KitchenRuleId } from '../../data/allergen-meta';

export function AllergenVectorIcon({
  id,
  size = 18,
  className = '',
}: {
  id: AllergenId;
  size?: number;
  className?: string;
}) {
  const props = { size, className, 'aria-hidden': true as const };

  switch (id) {
    case 'peanut':
    case 'treenut':
    case 'coconut':
      return <Nut {...props} />;
    case 'milk':
    case 'lactose':
      return <Milk {...props} />;
    case 'egg':
      return <Egg {...props} />;
    case 'gluten':
    case 'celiac':
    case 'corn':
      return <Wheat {...props} />;
    case 'fish':
      return <Fish {...props} />;
    case 'crustacean':
      return <Shrimp {...props} />;
    case 'mollusc':
      return <Shell {...props} />;
    case 'soy':
    case 'legumes':
      return <Bean {...props} />;
    case 'sesame':
    case 'seeds':
    case 'lupin':
      return <Flower2 {...props} />;
    case 'mustard':
    case 'nightshade':
      return <Flame {...props} />;
    case 'celery':
    case 'allium':
      return <Leaf {...props} />;
    case 'citrus':
    case 'kiwi':
    case 'latex_fruits':
    case 'berries':
      return <Citrus {...props} />;
    case 'alcohol':
      return <GlassWater {...props} />;
    case 'sulphite':
    case 'msg':
      return <AlertTriangle {...props} />;
    default:
      return <ShieldAlert {...props} />;
  }
}

export function KitchenRuleVectorIcon({
  id,
  size = 16,
  className = '',
}: {
  id: KitchenRuleId;
  size?: number;
  className?: string;
}) {
  const props = { size, className, 'aria-hidden': true as const };

  switch (id) {
    case 'clean_surfaces':
      return <Sparkles {...props} />;
    case 'separate_utensils':
      return <UtensilsCrossed {...props} />;
    case 'separate_oil':
      return <Droplet {...props} />;
    case 'clean_blender_grill':
      return <Flame {...props} />;
    case 'check_sauces':
      return <Ban {...props} />;
    case 'avoid_crumbs':
      return <Cookie {...props} />;
    default:
      return <ShieldAlert {...props} />;
  }
}
