import AeroButton from "./AeroButton";

// Row of category buttons. Props: categories (array), active (selected one), onChange (function)
export default function FilterBar({ categories, active, onChange }) {
  return (
    <div role="group" aria-label="Filter projects by category" className="mt-6 flex flex-wrap gap-2">
      {categories.map((category) => {
        const isActive = category === active;
        return (
          <AeroButton
            key={category}
            type="button"
            size="sm"
            variant={isActive ? "aqua" : "glass"}
            aria-pressed={isActive}
            onClick={() => onChange(category)}
          >
            {category}
          </AeroButton>
        );
      })}
    </div>
  );
}
