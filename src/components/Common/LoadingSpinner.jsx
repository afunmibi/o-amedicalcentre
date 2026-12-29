import { Loader2 } from "lucide-react";

export default function LoadingSpinner({ size = 40, text = "Loading..." }) {
  return (
    <div className="flex flex-col items-center justify-center gap-4 py-20">
      <Loader2 size={size} className="text-primary animate-spin" />
      {text && <p className="text-dark font-medium">{text}</p>}
    </div>
  );
}
