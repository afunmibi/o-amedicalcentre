import { motion } from "framer-motion";
import { Star, UserRound } from "lucide-react";
import { Link } from "react-router-dom";
import Card from "../Common/Card";
import Badge from "../Common/Badge";

export default function DoctorCard({ doctor, index = 0, Icon = UserRound }) {
  const rating = doctor.rating || 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
    >
      <Card className="group text-center overflow-hidden">
        <div className="relative mb-6">
          <div className="w-24 h-24 sm:w-32 sm:h-32 mx-auto rounded-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center ring-4 ring-primary/10 group-hover:ring-primary/30 transition-all duration-500">
            <Icon size={56} className="text-primary group-hover:scale-110 transition-transform duration-500" />
          </div>
          {doctor.available && (
            <span className="absolute top-0 right-8 w-4 h-4 bg-success rounded-full border-2 border-white">
              <span className="absolute inset-0 bg-success rounded-full animate-ping opacity-50" />
            </span>
          )}
        </div>

        <h3 className="text-xl font-display font-bold text-charcoal mb-1">
          {doctor.name}
        </h3>
        {doctor.title && <p className="text-accent font-medium text-sm mb-3">{doctor.title}</p>}
        {doctor.specialization && <p className="text-gray-600 text-sm mb-3">{doctor.specialization}</p>}

        {doctor.qualifications?.length > 0 && (
          <div className="flex flex-wrap justify-center gap-1.5 mb-4">
            {doctor.qualifications.map((q) => (
              <Badge key={q} variant="primary" size="sm">{q}</Badge>
            ))}
          </div>
        )}

        {rating > 0 && (
          <div className="flex items-center justify-center gap-1 mb-4">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star
                key={star}
                size={16}
                className={star <= Math.floor(rating) ? "text-warm fill-warm" : "text-light-gray"}
              />
            ))}
            <span className="text-sm text-gray-500 ml-1">
              ({doctor.reviews} reviews)
            </span>
          </div>
        )}

        <Link
          to={`/doctors/${doctor.slug}`}
          className="inline-flex items-center gap-2 px-6 py-2.5 bg-primary/5 text-primary rounded-xl font-medium text-sm hover:bg-primary hover:text-white transition-all duration-300"
        >
          View Profile
        </Link>
      </Card>
    </motion.div>
  );
}
