import { motion } from "framer-motion";
import { Clock } from "lucide-react";
import { HOURS } from "../../utils/constants";
import Card from "../Common/Card";
import { useSiteContent } from "../../context/SiteContentContext";

export default function HoursSection() {
  const { getContact } = useSiteContent();
  const contact = getContact();
  const hours = contact?.hours?.length ? contact.hours : [HOURS.weekday, HOURS.saturday, HOURS.sunday];
  const schedule = [
    { day: "Monday - Friday", clinic: hours[0], emergency: contact.emergency },
    { day: "Saturday", clinic: hours[1], emergency: contact.emergency },
    { day: "Sunday", clinic: hours[2], emergency: contact.emergency },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
    >
      <Card glass className="overflow-hidden">
        <div className="flex items-center gap-3 mb-6">
          <Clock size={24} className="text-primary" />
          <h3 className="text-xl font-display font-bold text-charcoal">Operating Hours</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-light-gray">
                <th className="text-left py-3 font-semibold text-charcoal">Day</th>
                <th className="text-left py-3 font-semibold text-charcoal">Clinic Hours</th>
                <th className="text-left py-3 font-semibold text-charcoal">Emergency</th>
              </tr>
            </thead>
            <tbody>
              {schedule.map((row) => (
                <tr key={row.day} className="border-b border-light-gray/50 last:border-0">
                  <td className="py-3 font-medium text-charcoal">{row.day}</td>
                  <td className="py-3 text-gray-600">{row.clinic}</td>
                  <td className="py-3">
                    <span className="text-success font-medium">{row.emergency}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </motion.div>
  );
}
