import { formatCategory } from "@/lib/format";

export default function CategoryFilter({
  categories,
  selectedCategories,
  onToggleCategory,
}) {
  return (
    // fieldset + legend gives the checkboxes a group name, so screen readers
    // say "Category" before the individual options.
    <fieldset>
      <legend className="mb-1 font-medium text-gray-900">Category</legend>
      {categories.map((category) => (
        // The label wraps the checkbox, so clicking the text works too.
        <label
          key={category}
          className="flex cursor-pointer items-center gap-2 py-1.5 text-gray-800"
        >
          <input
            type="checkbox"
            checked={selectedCategories.includes(category)}
            onChange={() => onToggleCategory(category)}
            className="size-4 accent-gray-900"
          />
          {formatCategory(category)}
        </label>
      ))}
    </fieldset>
  );
}
