import Link from "next/link";

export default function MdxLayout({ children }: { children: React.ReactNode }) {
  // Create any shared layout or styles here
  return (
    <div>
      {children}
      <Link href="/" className="inline-block mt-12 ml-4 text-sky-500 hover:text-sky-700">
        ← Go back
      </Link>
    </div>
  )
}