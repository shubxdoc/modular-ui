"use client";

import { Icons } from "@/components/icons";
import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Link } from "next-view-transitions";
import { motion } from "motion/react";
import { siteConfig } from "@/config/site";

export const HeroSection = () => {
  const brands = [
    {
      title: "Tailwind 4",
      logo: Icons.tailwind,
      tooltip: "",
    },
    {
      title: "React 19",
      logo: Icons.react,
      tooltip: "",
    },
    {
      title: "Next.js 15.3",
      logo: Icons.nextjs,
      tooltip: "",
    },

    {
      title: "shadcn/ui",
      logo: Icons.shadcn,
      tooltip: "",
    },
    {
      title: "Motion",
      logo: Icons.motion,
      tooltip: "",
      className: "size-9 md:size-10 -mt-2",
    },
  ];

  const sentence = `:  Bare-bones components, fully yours to style.`;
  const subText = `An open-source library of UI components and animations, built with React, TypeScript, Tailwind CSS, and Motion. It's designed to seamlessly integrate with shadcn/ui.`;

  const words = sentence.split(" ");

  return (
    <>
      <div className="flex flex-col items-center gap-10 py-8 md:py-18 lg:py-22">
        <motion.h1
          className="text-primary/90 scroll-m-20 text-center text-4xl md:text-5xl font-extrabold tracking-tight leading-tight text-balance"
          initial="hidden"
          animate="visible"
          variants={{
            visible: { transition: { staggerChildren: 0.08 } }, // gap between words
          }}
        >
          <motion.span
            className="text-modular"
            variants={{
              hidden: { opacity: 0, y: 10, filter: "blur(10px)" },
              visible: {
                opacity: 1,
                y: 0,
                filter: "blur(0px)",
                transition: { duration: 0.3 },
              },
            }}
          >
            {siteConfig.name}{" "}
          </motion.span>
          {words.map((word, i) => (
            <motion.span
              key={i}
              className="inline-block mr-1"
              variants={{
                hidden: { opacity: 0, y: 10, filter: "blur(10px)" },
                visible: {
                  opacity: 1,
                  y: 0,
                  filter: "blur(0px)",
                  transition: { duration: 0.3 },
                },
              }}
            >
              {word}
            </motion.span>
          ))}

          <br />

          <motion.span
            className="text-base md:text-xl font-medium text-ring block mt-2"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: words.length * 0.09, duration: 0.4 }} // show after main text
          >
            {subText}
          </motion.span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, filter: "blur(10px)", y: 10 }}
          animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
          transition={{ duration: 0.3, delay: words.length * 0.09 }}
          className="flex relative items-center gap-3.5 mb-2 group"
        >
          <div className="absolute inset-0 -z-10 duration-300 ease-in-out opacity-40 transition-all bg-gradient-to-r from-slate-300 via-blue-300 to-slate-300 rounded-xl blur-2xl filter group-hover:opacity-60 group-hover:duration-200"></div>
          <Button
            asChild
            size="lg"
            className="text-xs px-2.5 text-nowrap md:text-sm md:px-4 rounded-lg gap-1.5 group-hover:-translate-y-0.5"
          >
            <Link href="/docs/installation"> Get Started</Link>
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, filter: "blur(10px)", y: 10 }}
          animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
          transition={{ duration: 0.3, delay: words.length * 0.1 }}
          className="flex items-center justify-center gap-6 -ms-3"
        >
          {brands.map((brand, index) => (
            <div key={index} className="flex flex-col items-center">
              <Tooltip>
                <TooltipTrigger className="size-5 md:size-6">
                  {brand.logo({
                    className:
                      "opacity-70" +
                      (brand.className
                        ? ` ${brand.className}`
                        : "w-full h-full"),
                  })}
                </TooltipTrigger>
                <TooltipContent>{brand.title}</TooltipContent>
              </Tooltip>
            </div>
          ))}
        </motion.div>
      </div>
    </>
  );
};
