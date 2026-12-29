import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Calendar, MapPin, Heart } from "lucide-react";
import Card from "../Common/Card";
import { communityIconMap, communityCategoryIconMap } from "../../utils/communityIcons";

export default function ServiceCard({ service, index = 0 }) {
  const [imageFailed, setImageFailed] = useState(false);
  const Icon = communityIconMap[service.icon] || communityCategoryIconMap[service.category] || Heart;
  const hasImage = Boolean(service.image) && !imageFailed;
  const category = service.category || "Community Outreach";

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: (index % 9) * 0.05 }}
      className="h-full"
    >
      <Link
        to={`/community-services/${service.id}`}
        className="group block h-full"
        aria-label={`Read more about ${service.title}`}
      >
        <Card
          hover={false}
          padding={false}
          className="h-full overflow-hidden flex flex-col transition-all duration-300 hover:-translate-y-2 hover:border-primary/30 hover:shadow-xl"
        >
          <div className="aspect-[16/10] overflow-hidden bg-gradient-to-br from-primary/10 to-accent/10">
            {hasImage ? (
              <img
                src={service.image}
                alt={service.title}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                onError={() => setImageFailed(true)}
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center">
                <div className="w-20 h-20 rounded-2xl gradient-bg flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <Icon size={40} className="text-white" />
                </div>
              </div>
            )}
          </div>

          <div className="p-6 flex flex-col flex-1">
            <div className="flex items-center gap-2 mb-3 flex-wrap">
              <span className="text-xs font-medium text-primary bg-primary/5 px-2.5 py-1 rounded-full">
                {category}
              </span>
              {service.date && (
                <span className="text-xs text-gray-400 flex items-center gap-1">
                  <Calendar size={12} />
                  {service.date}
                </span>
              )}
            </div>

            <h3 className="text-lg font-display font-bold text-charcoal mb-2 group-hover:text-primary transition-colors line-clamp-2">
              {service.title}
            </h3>

            <p className="text-gray-600 text-sm leading-relaxed line-clamp-3">
              {service.description}
            </p>

            <div className="mt-auto pt-4 flex items-center justify-between gap-3 border-t border-light-gray/60">
              {service.location ? (
                <span className="flex items-center gap-1.5 text-xs text-gray-400 min-w-0">
                  <MapPin size={12} className="shrink-0" />
                  <span className="truncate">{service.location}</span>
                </span>
              ) : (
                <span />
              )}
              <span className="flex items-center gap-1 text-xs font-semibold text-primary shrink-0">
                Read more
                <ArrowRight size={13} className="group-hover:translate-x-0.5 transition-transform" />
              </span>
            </div>
          </div>
        </Card>
      </Link>
    </motion.div>
  );
}
