export default function CategorySlider({ onSelect, activeCategory }) {
  const categories = [
    { id: 1, name: "Bánh Ăn Sáng" },
    { id: 2, name: "Bánh Croissant" },
    { id: 3, name: "Bánh Kem" },
    { id: 4, name: "Cookie Healthy" },
  ];

  return (
    <div className="overflow-x-auto py-8 bg-white sticky top-16 z-40">
      <div className="flex gap-6 px-6">
        {categories.map(cat => (
          <button
            key={cat.id}
            onClick={() => onSelect(cat.name)}
            className={`flex-shrink-0 px-4 py-2 rounded-full border ${activeCategory===cat.name ? 'bg-yellow-400 text-black' : 'bg-gray-200'}`}
          >
            {cat.name}
          </button>
        ))}
      </div>
    </div>
  );
}