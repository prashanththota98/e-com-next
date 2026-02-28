import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="h-screen bg-purple-800 flex flex-col items-center justify-center">
      <h1 className=" text-white">Home</h1>

      <Link
        href="/login"
        className="bg-amber-400 pl-2 pr-2 pt-1 pb-1 rounded-[3px]"
      >
        go to Login
      </Link>
      <Link
        href="/products"
        className="bg-amber-400 pl-2 pr-2 pt-1 pb-1 rounded-[3px]"
      >
        go to products
      </Link>
    </div>
  );
}
