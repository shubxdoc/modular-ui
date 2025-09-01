import { Metadata } from "next";
import { Navbar } from "../../components/navbar";
import { Footer } from "@/components/footer";

export const metadata: Metadata = {
  title: {
    template: "ModularUI - Open Source Components",
    default: "ModularUI",
  },
};

export default function HomeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Navbar />
      <main className="w-full h-[85vh]">{children}</main>
      <Footer />
    </>
  );
}
