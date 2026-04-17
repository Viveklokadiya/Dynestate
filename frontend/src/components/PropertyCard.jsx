import { Link } from "react-router-dom";
import { formatCurrency } from "../services/formatters";

export default function PropertyCard({ property, onBook }) {
  return (
    <article className="bg-white rounded-xl border border-outline-variant/30 overflow-hidden hover:shadow-lg transition-shadow flex flex-col">
      {/* Image placeholder */}
      <div className="h-44 bg-gradient-to-br from-secondary/10 to-tertiary-fixed-dim/10 flex items-center justify-center">
        <span className="material-symbols-outlined text-5xl text-on-surface-variant/30">apartment</span>
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col flex-1">
        <div className="flex items-start justify-between gap-2 mb-3">
          <div className="flex-1 min-w-0">
            <p className="text-xs font-bold tracking-widest uppercase text-secondary mb-0.5 truncate">
              {property.listingType || "Listing"}
            </p>
            <h3 className="font-bold text-on-surface font-headline text-base leading-tight truncate">
              {property.name}
            </h3>
          </div>
          <span className="shrink-0 text-xs font-bold bg-secondary/10 text-secondary px-2 py-1 rounded-full">
            {property.status || "Available"}
          </span>
        </div>

        <dl className="grid grid-cols-2 gap-x-4 gap-y-2 mb-4 flex-1">
          {[
            ["Type", property.propertyType || "—"],
            ["Price", formatCurrency(property.price)],
            ["Area", property.area || "—"],
            ["Location", property.location || "—"],
          ].map(([label, value]) => (
            <div key={label}>
              <dt className="text-[10px] font-bold uppercase tracking-wider text-on-surface-variant">{label}</dt>
              <dd className="text-sm font-medium text-on-surface truncate">{value}</dd>
            </div>
          ))}
        </dl>

        <div className="flex gap-2 mt-auto pt-2 border-t border-outline-variant/20">
          <Link
            className="flex-1 text-center border border-outline-variant rounded-lg py-2 text-sm font-bold text-on-surface hover:bg-surface-container transition-colors"
            to={`/properties/${property.id}`}
          >
            View Details
          </Link>
          <button
            className="flex-1 bg-primary text-white rounded-lg py-2 text-sm font-bold hover:opacity-90 transition-opacity"
            type="button"
            onClick={() => onBook(property)}
          >
            Book Visit
          </button>
        </div>
      </div>
    </article>
  );
}
