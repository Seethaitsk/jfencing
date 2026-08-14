import Link from "next/link";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
}

export default function Breadcrumb({ items }: BreadcrumbProps) {
  return (
    <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-gray-400 font-medium">
      <Link href="/" className="breadcrumb-link text-white hover:text-brand-orange transition-colors">
        Home
      </Link>
      {items.map((item, index) => {
        const isLast = index === items.length - 1;
        return (
          <span key={index} className="flex items-center gap-2">
            <i className="fas fa-chevron-right text-xs text-brand-orange" aria-hidden="true" />
            {isLast || !item.href ? (
              <span className="text-brand-orange font-bold">{item.label}</span>
            ) : (
              <Link href={item.href} className="breadcrumb-link text-white hover:text-brand-orange transition-colors">
                {item.label}
              </Link>
            )}
          </span>
        );
      })}
    </nav>
  );
}
