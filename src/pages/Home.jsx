import { useState, useRef, useEffect } from "react";
import HeroSlider from "../components/HeroSlider";
import CategorySlider from "../components/CategorySlider";
import ProductCard from "../components/ProductCard";
import Newsletter from "../components/Newsletter";

const products = [
  { id: 1, title: "Bánh mì phô mai", category: "Bánh Ăn Sáng", price: 35000, image: "https://picsum.photos/id/1011/600/400" },
  { id: 2, title: "Croissant bơ", category: "Bánh Croissant", price: 28000, image: "https://picsum.photos/id/1014/600/400" },
  { id: 3, title: "Bento cake", category: "Bánh Kem", price: 120000, image: "https://picsum.photos/id/1018/600/400" },
  { id: 4, title: "Cookie healthy", category: "Cookie Healthy", price: 45000, image: "https://picsum.photos/id/1021/600/400" },
];

export default function Home() {
  const categories = ["Bánh Ăn Sáng", "Bánh Croissant", "Bánh Kem", "Cookie Healthy"];
  const refs = categories.reduce((acc, cat) => { acc[cat] = useRef(null); return acc; }, {});
  const [activeCategory, setActiveCategory] = useState(categories[0]);

  const handleSelect = (cat) => {
    refs[cat].current?.scrollIntoView({ behavior: "smooth" });
    setActiveCategory(cat);
  };

  useEffect(() => {
    const handleScroll = () => {
      let current = activeCategory;
      for (let cat of categories) {
        const section = refs[cat].current;
        if (section) {
          const { top } = section.getBoundingClientRect();
          if (top <= 150) {
            current = cat;
          }
        }
      }
      setActiveCategory(current);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="pt-20">
      <HeroSlider />
      <CategorySlider onSelect={handleSelect} activeCategory={activeCategory} />
      <div className="container mx-auto px-4 py-12">
        {categories.map(cat => (
          <div key={cat} ref={refs[cat]} className="mb-12">
            <h2 className="text-2xl font-bold mb-6">{cat}</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {products.filter(p => p.category === cat).map(p => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        ))}
      </div>
      <Newsletter />
    </div>
  );
}