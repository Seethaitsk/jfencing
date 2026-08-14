import Link from "next/link";

export default function NotFound() {
  return (
    <section className="min-h-[60vh] flex items-center justify-center py-20 px-4 text-center">
      <div className="max-w-md mx-auto space-y-6">
        <div className="w-20 h-20 bg-brand-orange/10 text-brand-orange rounded-3xl mx-auto flex items-center justify-center text-3xl font-black border border-brand-orange/20">
          404
        </div>
        <h1 className="text-3xl font-black text-brand-dark">Page Not Found</h1>
        <p className="text-gray-600 text-sm font-medium">
          The page you are looking for does not exist or has been moved.
        </p>
        <div>
          <Link
            href="/"
            className="btn-pill btn-pill-orange text-sm px-6 py-3 shadow-lg inline-flex items-center gap-2"
          >
            <span>Return to Home</span>
            <i className="fas fa-arrow-right text-xs" />
          </Link>
        </div>
      </div>
    </section>
  );
}
