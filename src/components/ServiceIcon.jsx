import {
  BadgeCheck,
  BarChart3,
  BookOpenCheck,
  Briefcase,
  Building2,
  Calculator,
  Compass,
  FileCheck2,
  FileSpreadsheet,
  Landmark,
  ReceiptText,
  Scale,
} from 'lucide-react';

const ICON_MAP = {
  'gst-services': ReceiptText,
  'income-tax-return': FileCheck2,
  'tds-compliance': Calculator,
  'accounting-bookkeeping': BookOpenCheck,
  'company-registration': Building2,
  'pvt-ltd-compliance': Landmark,
  'llp-registration': Scale,
  'msme-udyam': BadgeCheck,
  'business-licensing': FileSpreadsheet,
  'financial-statements': BarChart3,
  'tax-planning': Compass,
  'business-advisory': Briefcase,
};

export default function ServiceIcon({ id, className = 'h-5 w-5' }) {
  const Icon = ICON_MAP[id] || Briefcase;
  return <Icon className={className} />;
}
