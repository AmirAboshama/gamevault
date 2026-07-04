import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-6xl flex-col items-center px-4 py-24 text-center sm:px-6">
      <h1 className="text-xl font-semibold text-white">Page not found</h1>
      <p className="mt-2 text-sm text-ludex-muted">
        The page or game you&apos;re looking for doesn&apos;t exist.
      </p>
      <Link
        href="/"
        className="mt-6 rounded-full bg-ludex-accent px-4 py-2 text-sm font-medium text-ludex-accent-ink hover:opacity-90"
      >
        Back to browse
      </Link>
    </div>
  );
}
