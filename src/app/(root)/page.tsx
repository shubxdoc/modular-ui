import { HeroSection } from "./components/hero-section";

export default function Home() {
  return (
    <>
      <div className="absolute -z-50 bottom-0 left-0 right-0 top-0 bg-[linear-gradient(to_right,#4f4f4f50_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f50_1px,transparent_1px)] bg-[size:24px_24px] opacity-30 dark:opacity-70 [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div>

      <main className="flex justify-center items-center h-full mx-auto max-w-4xl overflow-x-hidden ">
        <HeroSection />
      </main>
    </>
  );
}
