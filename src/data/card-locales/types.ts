import type { AllergenId, KitchenRuleId, SeverityLevel, TreeNutId } from '../allergen-meta';

export interface CardPhrases {
  alertBanner: Record<SeverityLevel, string>;
  statementPrefix: Record<SeverityLevel, string>;
  cannotEat: string;
  avoidHeading: string;
  kitchenRulesHeading: string;
  severityWarning: Record<SeverityLevel, string>;
  emergencyHeading: string;
  personalNoteHeading: string;
  thankYou: string;
  chefConfirm: string;
  scanQrLabel: string;
  frontLabel: string;
  backLabel: string;
  bilingualRefLabel: string;
}

export interface AllergenTranslation {
  name: string;
  tags: string[];
}

export interface CardLocale {
  phrases: CardPhrases;
  allergens: Record<AllergenId, AllergenTranslation>;
  treeNuts: Record<TreeNutId, string>;
  allTreeNutsLabel: string;
  kitchenRules: Record<KitchenRuleId, string>;
}
