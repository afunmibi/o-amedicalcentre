import { motion } from "framer-motion";
import { MapPin } from "lucide-react";

export default function LocationMap() {
  return (
    <section className="py-20 bg-light/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-charcoal mt-2 mb-4">
            Find Us Here
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            We are conveniently located in Asero Estate, Abeokuta.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-3xl overflow-hidden shadow-xl border border-light-gray"
        >
          <div className="aspect-video bg-gradient-to-br from-light to-primary/5 flex items-center justify-center relative">
            <div className="text-center">
              <MapPin size={48} className="text-primary mx-auto mb-4" />
              <h3 className="text-xl font-display font-bold text-charcoal mb-2">
                O & A Medical Centre
              </h3>
              <p className="text-gray-600">Asero Estate, Abeokuta, Ogun State</p>
              <a
                href="https://maps.google.com/?q=Asero+Housing+Estate+Abeokuta"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 mt-4 px-6 py-3 gradient-bg text-white rounded-xl hover:shadow-lg hover:shadow-primary/30 transition-all"
              >
                <MapPin size={18} />
                Open in Google Maps
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
