import { motion } from "framer-motion";

const shimmer = "bg-gradient-to-r from-gray-100 via-gray-200 to-gray-100 bg-[length:200%_100%] animate-shimmer rounded-lg";

export function TableSkeleton({ rows = 5, cols = 6 }) {
  return (
    <div className="bg-white rounded-2xl overflow-hidden card-shadow">
      <div className="overflow-x-auto p-4">
        <div className={`grid gap-4`} style={{ gridTemplateColumns: `repeat(${cols}, 1fr)` }}>
          {Array.from({ length: cols }).map((_, i) => (
            <div key={i} className={`h-4 ${shimmer}`} />
          ))}
        </div>
        {Array.from({ length: rows }).map((_, r) => (
          <div key={r} className={`grid gap-4 mt-4`} style={{ gridTemplateColumns: `repeat(${cols}, 1fr)` }}>
            {Array.from({ length: cols }).map((_, c) => (
              <div key={c} className={`h-3.5 ${shimmer}`} style={{ width: c === cols - 1 ? "60%" : "90%" }} />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export function CardSkeleton({ count = 4 }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {Array.from({ length: count }).map((_, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.05 }}
          className="bg-white rounded-2xl p-6 card-shadow"
        >
          <div className={`w-12 h-12 rounded-xl ${shimmer} mb-4`} />
          <div className={`h-6 w-16 ${shimmer} mb-2`} />
          <div className={`h-4 w-24 ${shimmer}`} />
        </motion.div>
      ))}
    </div>
  );
}

export function DoctorCardSkeleton({ count = 6 }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="bg-white rounded-2xl p-5 card-shadow">
          <div className="flex items-start gap-4">
            <div className={`w-14 h-14 rounded-full ${shimmer} shrink-0`} />
            <div className="flex-1">
              <div className={`h-5 w-32 ${shimmer} mb-2`} />
              <div className={`h-3 w-20 ${shimmer} mb-2`} />
              <div className={`h-3 w-40 ${shimmer}`} />
            </div>
          </div>
          <div className="mt-3 pt-3 border-t border-light-gray/50 flex gap-2">
            <div className={`flex-1 h-8 ${shimmer}`} />
            <div className={`flex-1 h-8 ${shimmer}`} />
          </div>
        </div>
      ))}
    </div>
  );
}

export function StatsCardSkeleton() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {Array.from({ length: 4 }).map((_, i) => (
        <div key={i} className="bg-white rounded-2xl p-6 card-shadow">
          <div className={`w-12 h-12 rounded-xl ${shimmer} mb-4`} />
          <div className={`h-7 w-20 ${shimmer} mb-2`} />
          <div className={`h-4 w-28 ${shimmer}`} />
        </div>
      ))}
    </div>
  );
}
