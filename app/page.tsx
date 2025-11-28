import Link from "next/link";
import Herolink from "@/app/components/hero";
import Mainlink from "@/app/components/main";

export default function Home() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Hero */}
      <Herolink />

      {/* Projects */}
      <div className="mb-20">
        <Mainlink />
      </div>
    </div>
  );
}
