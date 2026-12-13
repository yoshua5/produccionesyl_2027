import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container-x grid min-h-[70vh] place-items-center pt-24 text-center">
      <div>
        <p className="font-display text-7xl font-bold text-gradient">404</p>
        <h1 className="mt-4 text-2xl font-semibold">Esta página no existe · This page does not exist</h1>
        <Link href="/" className="btn btn-primary mt-8">Inicio / Home</Link>
      </div>
    </div>
  );
}
