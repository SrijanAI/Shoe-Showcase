import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gray-950 text-gray-400 py-16 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
        <div>
          <h3 className="text-white text-lg font-bold tracking-tight mb-4">
            SHOE<span className="text-gray-500">CASE</span>
          </h3>
          <p className="text-sm leading-relaxed">
            Curating the finest footwear from around the world. Premium shoes
            for every occasion.
          </p>
        </div>
        <div>
          <h4 className="text-white text-sm font-semibold mb-4 uppercase tracking-wider">
            Navigate
          </h4>
          <div className="flex flex-col gap-2">
            <Link href="/" className="text-sm hover:text-white transition-colors">
              Home
            </Link>
            <Link href="/collection" className="text-sm hover:text-white transition-colors">
              Collection
            </Link>
          </div>
        </div>
        <div>
          <h4 className="text-white text-sm font-semibold mb-4 uppercase tracking-wider">
            Connect
          </h4>
          <div className="flex flex-col gap-2 text-sm">
            <span>Instagram</span>
            <span>Twitter</span>
            <span>contact@shoecase.com</span>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-gray-800 text-center text-xs text-gray-600">
        &copy; {new Date().getFullYear()} SHOECASE. All rights reserved.
      </div>
    </footer>
  );
}
