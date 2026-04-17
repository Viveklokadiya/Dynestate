import { Link } from "react-router-dom";
import { formatCurrency } from "../services/formatters";

export default function PropertyCard({ property, onBook }) {
  return (
    <article className="card-hover flex flex-col overflow-hidden group">
      {/* Image placeholder */}
      <div className="relative h-44 bg-gradient-to-br from-teal-50 to-sky-50 flex items-center justify-center overflow-hidden">
        <span className="material-symbols-outlined text-teal-200 transition-transform group-hover:scale-110"
          style={{ fontSize: 56 }}>apartment</span>
        <div className="absolute top-3 right-3">
          <span className="badge badge-teal">{property.status || "Available"}</span>
        </div>
        {property.listingType && (
          <div className="absolute top-3 left-3">
            <span className="badge badge-sky">{property.listingType}</span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col flex-1">
        <div className="mb-3">
          <p className="eyebrow mb-0.5">{property.propertyType || "Property"}</p>
          <h3 className="font-headline font-bold text-slate-900 text-base leading-tight truncate">
            {property.name}
          </h3>
          {property.location && (
            <p className="flex items-center gap-1 text-xs text-slate-400 mt-1">
              <span className="material-symbols-outlined" style={{ fontSize: 13 }}>location_on</span>
              {property.location}
            </p>
          )}
        </div>

        <div className="flex items-center justify-between mb-4">
          <p className="text-lg font-headline font-extrabold text-teal-600">
            {formatCurrency(property.price)}
            {property.isRent && <span className="text-sm font-semibold text-slate-400">/mo</span>}
          </p>
          {property.area && (
            <span className="text-xs text-slate-400 font-medium">{property.area}</span>
          )}
        </div>

        <div className="flex gap-2 mt-auto pt-3 border-t border-slate-100">
          <Link
            className="btn-ghost flex-1 text-sm py-2"
            to={`/properties/${property.id}`}
          >
            View Details
          </Link>
          <button
            className="btn-primary flex-1 text-sm py-2"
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
