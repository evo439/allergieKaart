import {
  Ban,
  Banana,
  Bean,
  Cherry,
  Citrus,
  Cookie,
  Droplet,
  Egg,
  Fish,
  Flame,
  FlaskConical,
  FlaskRound,
  Flower,
  LeafyGreen,
  Milk,
  MilkOff,
  Nut,
  Shell,
  ShieldAlert,
  Shrimp,
  Sparkles,
  Sprout,
  UtensilsCrossed,
  Wheat,
  WheatOff,
  Wine,
} from 'lucide-react';
import type { AllergenId, KitchenRuleId } from '../../data/allergen-meta';

interface CustomIconProps {
  size: number;
  className?: string;
}

function PeanutIcon({ size, className }: CustomIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <g transform="rotate(38 12 12)">
        <path d="M12 2.8c3 0 4.6 1.9 4.6 4.4 0 2-1.4 3.4-1.4 4.8s1.7 2.8 1.7 5c0 2.6-1.9 4.2-4.9 4.2s-4.9-1.6-4.9-4.2c0-2.2 1.7-3.6 1.7-5s-1.4-2.8-1.4-4.8c0-2.5 1.6-4.4 4.6-4.4Z" />
        <path d="M10.2 7.5h3.6" />
        <path d="M9.8 16.5h4.4" />
      </g>
    </svg>
  );
}

function CoconutIcon({ size, className }: CustomIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="5" />
      <circle cx="10.5" cy="11" r="0.7" fill="currentColor" />
      <circle cx="13.5" cy="11" r="0.7" fill="currentColor" />
      <circle cx="12" cy="13.6" r="0.7" fill="currentColor" />
    </svg>
  );
}

function SesameIcon({ size, className }: CustomIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 3.5c2 2.4 2.6 4.4 2.6 5.6a2.6 2.6 0 1 1-5.2 0c0-1.2.6-3.2 2.6-5.6Z" />
      <path d="M6.8 12.2c1.8 2.1 2.3 3.8 2.3 4.9a2.3 2.3 0 1 1-4.6 0c0-1.1.5-2.8 2.3-4.9Z" />
      <path d="M17.2 12.2c1.8 2.1 2.3 3.8 2.3 4.9a2.3 2.3 0 1 1-4.6 0c0-1.1.5-2.8 2.3-4.9Z" />
    </svg>
  );
}

function MustardBottleIcon({ size, className }: CustomIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 2.5 10.5 6h3L12 2.5Z" />
      <path d="M9 6h6v2.5H9z" />
      <path d="M8 8.5h8a1.5 1.5 0 0 1 1.5 1.5v9.5a2 2 0 0 1-2 2h-7a2 2 0 0 1-2-2V10A1.5 1.5 0 0 1 8 8.5Z" />
      <path d="M9.5 14h5" />
    </svg>
  );
}

function GarlicIcon({ size, className }: CustomIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 3v3" />
      <path d="M12 6c-4 1.5-7 5-7 9a5 5 0 0 0 5 5h4a5 5 0 0 0 5-5c0-4-3-7.5-7-9Z" />
      <path d="M12 6c-1.8 2.2-2.5 5.4-2.5 9 0 2.5.8 4.2 1.5 5" />
      <path d="M12 6c1.8 2.2 2.5 5.4 2.5 9 0 2.5-.8 4.2-1.5 5" />
    </svg>
  );
}

function CornIcon({ size, className }: CustomIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 3c2.8 0 4.5 3 4.5 7.5 0 3.5-1.5 6.5-4.5 8.5-3-2-4.5-5-4.5-8.5C7.5 6 9.2 3 12 3Z" />
      <path d="M8.5 8h7" />
      <path d="M8 12h8" />
      <path d="M12 3v15.5" />
      <path d="M5 13c.5 4.2 3.2 7 7 8 3.8-1 6.5-3.8 7-8" />
    </svg>
  );
}

function PeaPodIcon({ size, className }: CustomIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M4.5 18.5c2 2 7 1.5 11.5-3s5-9.5 3-11.5c-2-2-7-1.5-11.5 3s-5 9.5-3 11.5Z" />
      <circle cx="9" cy="15" r="1.4" />
      <circle cx="12.2" cy="11.8" r="1.4" />
      <circle cx="15.3" cy="8.7" r="1.4" />
    </svg>
  );
}

function TomatoIcon({ size, className }: CustomIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 3.5V7" />
      <path d="M9 5.5 12 7l3-1.5" />
      <path d="M12 7c-4.7 0-8 2.9-8 7.2C4 18.4 7.3 21 12 21s8-2.6 8-6.8C20 9.9 16.7 7 12 7Z" />
    </svg>
  );
}

function KiwiIcon({ size, className }: CustomIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9" />
      <ellipse cx="12" cy="12" rx="2.2" ry="3.2" />
      <circle cx="12" cy="6.6" r="0.6" fill="currentColor" />
      <circle cx="12" cy="17.4" r="0.6" fill="currentColor" />
      <circle cx="7.4" cy="9.2" r="0.6" fill="currentColor" />
      <circle cx="16.6" cy="9.2" r="0.6" fill="currentColor" />
      <circle cx="7.4" cy="14.8" r="0.6" fill="currentColor" />
      <circle cx="16.6" cy="14.8" r="0.6" fill="currentColor" />
    </svg>
  );
}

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
      return <PeanutIcon size={size} className={className} />;
    case 'treenut':
      return <Nut {...props} />;
    case 'coconut':
      return <CoconutIcon size={size} className={className} />;
    case 'milk':
      return <Milk {...props} />;
    case 'lactose':
      return <MilkOff {...props} />;
    case 'egg':
      return <Egg {...props} />;
    case 'gluten':
      return <Wheat {...props} />;
    case 'celiac':
      return <WheatOff {...props} />;
    case 'corn':
      return <CornIcon size={size} className={className} />;
    case 'fish':
      return <Fish {...props} />;
    case 'crustacean':
      return <Shrimp {...props} />;
    case 'mollusc':
      return <Shell {...props} />;
    case 'soy':
      return <Bean {...props} />;
    case 'legumes':
      return <PeaPodIcon size={size} className={className} />;
    case 'sesame':
      return <SesameIcon size={size} className={className} />;
    case 'seeds':
      return <Sprout {...props} />;
    case 'lupin':
      return <Flower {...props} />;
    case 'mustard':
      return <MustardBottleIcon size={size} className={className} />;
    case 'nightshade':
      return <TomatoIcon size={size} className={className} />;
    case 'celery':
      return <LeafyGreen {...props} />;
    case 'allium':
      return <GarlicIcon size={size} className={className} />;
    case 'citrus':
      return <Citrus {...props} />;
    case 'kiwi':
      return <KiwiIcon size={size} className={className} />;
    case 'latex_fruits':
      return <Banana {...props} />;
    case 'berries':
      return <Cherry {...props} />;
    case 'alcohol':
      return <Wine {...props} />;
    case 'sulphite':
      return <FlaskConical {...props} />;
    case 'msg':
      return <FlaskRound {...props} />;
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
