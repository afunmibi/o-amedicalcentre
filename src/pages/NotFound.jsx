import { motion } from "framer-motion";
import { Home, ArrowLeft } from "lucide-react";
import Button from "../components/Common/Button";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-light p-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center max-w-lg"
      >
        <div className="text-8xl font-display font-bold gradient-text mb-4">404</div>
        <h1 className="text-3xl font-display font-bold text-charcoal mb-4">
          Page Not Found
        </h1>
        <p className="text-gray-600 mb-8">
          The page you're looking for doesn't exist or has been moved.
          Let's get you back on track.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button variant="primary" size="lg" to="/">
            <Home size={20} />
            Go Home
          </Button>
          <Button variant="secondary" size="lg" onClick={() => window.history.back()}>
            <ArrowLeft size={20} />
            Go Back
          </Button>
        </div>
      </motion.div>
    </div>
  );
}
