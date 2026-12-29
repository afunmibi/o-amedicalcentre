import { ChevronDown } from "lucide-react";

export default function ScrollToTop() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="fixed bottom-8 right-8 z-40 flex flex-col gap-2">
      <button
        onClick={scrollToTop}
        className="p-3 bg-primary text-white rounded-full shadow-lg shadow-primary/30 hover:shadow-xl hover:shadow-primary/40 hover:scale-110 transition-all duration-300"
        aria-label="Scroll to top"
      >
        <ChevronDown size={20} className="rotate-180" />
      </button>
    </div>
  );
}
