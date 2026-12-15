import { Link, useNavigate } from "react-router-dom";
import { Button } from "../components/Button";
import { ChevronLeft } from "lucide-react";

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-24 text-center bg-ivory">
      <div className="w-24 h-24 rounded-full bg-charcoal text-white flex items-center justify-center mb-8">
        <span className="text-3xl font-bold">404</span>
      </div>
      <h1 className="text-4xl font-bold text-charcoal mb-4">Page Not Found</h1>
      <p className="text-charcoal/80 mb-10 max-w-sm mx-auto">
        The page you're looking for doesn't exist or has been moved.
      </p>
      <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
        <Button asChild as={Link} to="/" className="px-12 py-4 text-lg">
          Go to Home
        </Button>
        <Button variant="outline" onClick={() => navigate(-1)} className="px-12 py-4 text-lg">
          Go Back
        </Button>
      </div>
    </div>
  );
}
