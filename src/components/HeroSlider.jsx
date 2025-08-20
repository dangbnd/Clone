import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function HeroSlider() {
  const slides = [
    { id: 1, title: "Summer Cake", subtitle: "Ngọt ngào mỗi ngày", image: "https://picsum.photos/id/1035/1200/400" },
    { id: 2, title: "Bánh Bento", subtitle: "Đặt nhanh – Giao tận nơi", image: "https://picsum.photos/id/1036/1200/400" },
    { id: 3, title: "Cookie Healthy", subtitle: "Ít đường, tốt cho sức khỏe", image: "https://picsum.photos/id/1037/1200/400" },
  ];

  const [index, setIndex] = useState(0);
  useEffect(() => {
    const interval = setInterval(() => setIndex(i => (i+1)%slides.length), 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative overflow-hidden">
      <AnimatePresence>
        <motion.div key={slides[index].id} initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} transition={{duration:1}} className="h-96 flex items-center justify-center bg-cover bg-center" style={{backgroundImage:`url(${slides[index].image})`}}>
          <div className="bg-black bg-opacity-40 p-6 rounded text-white text-center">
            <h2 className="text-4xl font-bold mb-2">{slides[index].title}</h2>
            <p className="text-lg">{slides[index].subtitle}</p>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}