"use client";

import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import { useState } from "react";
import PixelButton from "./utils/pixel-button";
import GitHubIcon from "./icons/github-icon";
import LinkedInIcon from "./icons/linkedin-icon";
import MailIcon from "./icons/mail-icon";
import ReloadIcon from "./icons/reload-icon";

const QUOTES = [
  "The greatest teacher, failure is.",
  "Do. Or do not. There is no try.",
  "In my experience, there is no such thing as luck.",
  "Your focus determines your reality.",
] as const;

type SectionId =
  | "experience"
  | "projects"
  | "skills"
  | "about"
  | "contact"
  | "random";

function scrollToSection(id: SectionId) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}

function renderPixelWaveText(
  parts: ReadonlyArray<{ text: string; className?: string }>,
  delayOffset = 0,
) {
  let index = delayOffset;
  const content: ReactNode[] = [];

  parts.forEach((part, partIndex) => {
    for (const character of part.text) {
      const isSpace = character === " ";
      const style = {
        "--pixel-index": index,
      } as CSSProperties;

      content.push(
        <span
          key={`${partIndex}-${index}-${character}`}
          className={`${isSpace ? "w-[0.6em]" : "pixel-title-letter"} ${part.className ?? ""}`.trim()}
          style={isSpace ? undefined : style}
          aria-hidden="true"
        >
          {isSpace ? "\u00A0" : character}
        </span>,
      );

      index += 1;
    }
  });

  return content;
}

export default function PortfolioHome() {
  const [quoteIndex, setQuoteIndex] = useState(0);

  const nextQuote = () => {
    setQuoteIndex((current) => (current + 1) % QUOTES.length);
  };

  return (
    <section
      id="top"
      className="relative flex min-h-[calc(100vh-80px)] scroll-mt-20 overflow-hidden px-6 pb-0 pt-8 sm:pt-10 lg:pt-14"
    >
      <div className="flex w-full flex-col">
        <div className="flex flex-1 flex-col justify-between">
          <div className="mb-8 mt-3 flex flex-col items-center justify-center gap-6 text-center sm:mb-10 sm:mt-5">
            <p className="font-space-mono text-body-14 italic text-white/92 sm:text-body-16">
              <span
                key={QUOTES[quoteIndex]}
                className="nav-item-glitch"
                data-text={`“${QUOTES[quoteIndex]}” — Yoda`}
              >
                “{QUOTES[quoteIndex]}”{" "}
                <span className="not-italic text-white">— Yoda</span>
              </span>
            </p>
            <div>
              <PixelButton
                variant="complex-icon"
                icon={<ReloadIcon className="size-6 text-white" />}
                aria-label="Show another quote"
                onClick={nextQuote}
              />
            </div>
          </div>

          <div className="grid flex-1 items-end gap-10 lg:grid-cols-[minmax(0,937px)_minmax(320px,1fr)] lg:gap-14">
            <div className="order-2 flex h-full items-center lg:order-1">
              <div className="space-y-10 sm:space-y-12 lg:space-y-15">
                <div className="flex flex-col items-center space-y-6 text-center sm:items-start sm:space-y-8 sm:text-left lg:space-y-9">
                  <h1
                    className="pixel-title-animate w-full text-center font-title text-title-20 leading-none tracking-[-0.04em] text-white sm:w-auto sm:text-left sm:tracking-normal md:text-title-28 flex items-center justify-center"
                    aria-label="Hi, I'm Martín Mendieta"
                  >
                    <span className="inline-flex max-w-full flex-wrap items-center justify-center gap-y-1 sm:flex-nowrap sm:justify-start sm:gap-y-0">
                      <span className="block mb-2 whitespace-nowrap text-center sm:inline sm:text-left">
                        {renderPixelWaveText([{ text: "Hi, I’m " }])}
                      </span>
                      <span className="block whitespace-nowrap text-center sm:inline sm:text-left">
                        {renderPixelWaveText([
                          {
                            text: "Martín Mendieta",
                            className: "text-bright-cyan-glow-100",
                          },
                        ])}
                      </span>
                    </span>
                  </h1>
                  <h1
                    className="pixel-title-animate w-full text-center font-title text-title-20 leading-none tracking-[-0.04em] text-white sm:w-auto sm:text-left sm:tracking-normal md:text-title-28 flex items-center justify-center"
                    aria-label="a Software Engineer"
                  >
                    <span className="inline-flex max-w-full flex-wrap items-center justify-center gap-y-1 sm:flex-nowrap sm:justify-start sm:gap-y-0">
                      <span className="block mb-2 whitespace-nowrap text-center sm:inline sm:text-left">
                        {renderPixelWaveText([{ text: "a " }], 6)}
                      </span>
                      <span className="block whitespace-nowrap text-center sm:inline sm:text-left">
                        {renderPixelWaveText(
                          [
                            {
                              text: "Software Engineer",
                              className: "text-bright-cyan-glow-100",
                            },
                          ],
                          7,
                        )}
                      </span>
                    </span>
                  </h1>
                </div>

                <p className="font-space-mono text-body-14 leading-[1.75] text-white/94 md:text-body-16 sm:leading-[1.8] text-center sm:text-start">
                  I&apos;m a professional with{" "}
                  <span className="text-neon-purple-100">
                    2 years of experience
                  </span>{" "}
                  who believes in solutions that consider users&apos;
                  requirements, motivations, frustrations, and preferences in
                  order to deliver a high-quality product. I mainly focus on{" "}
                  <span className="text-neon-purple-100">web development</span>{" "}
                  and <span className="text-neon-purple-100">UX/UI design</span>
                  .
                </p>

                <div className="flex flex-wrap items-end gap-x-8 gap-y-8 md:flex-nowrap justify-center sm:justify-start md:gap-10">
                  <div className="flex shrink-0 flex-nowrap items-end justify-center gap-6">
                    <div className="flex shrink-0 flex-col items-center gap-0.75">
                      <Image
                        src="/images/anakin.svg"
                        alt=""
                        width={51}
                        height={52}
                        className="h-13 w-12.75 object-contain"
                      />
                      <PixelButton
                        text="Download CV"
                        className="justify-center"
                        onClick={() => scrollToSection("experience")}
                      />
                    </div>

                    <div className="flex shrink-0 flex-col items-center gap-0.75">
                      <Image
                        src="/images/vader.svg"
                        alt=""
                        width={51}
                        height={52}
                        className="h-13 w-12.75 object-contain"
                      />
                      <PixelButton
                        text="Contact me"
                        icon={<MailIcon className="size-4 text-white" />}
                        className="justify-center"
                        onClick={() => scrollToSection("contact")}
                      />
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center justify-center gap-6">
                    <a
                      href="#projects"
                      aria-label="Go to projects"
                      className="group inline-flex h-11 w-11 items-center justify-center bg-midnight-blue-100 text-white shadow-[-3px_0_0_0_var(--color-white),3px_0_0_0_var(--color-black-100),0_-3px_0_0_var(--color-muted-violet-blue-100),0_4px_0_0_var(--color-black-100)] transition-[color,transform,background-color,box-shadow] duration-150 ease-out hover:-translate-y-px hover:bg-deep-electric-blue-100/35 hover:text-bright-cyan-glow-100 hover:shadow-[-3px_0_0_0_var(--color-white),3px_0_0_0_var(--color-black-100),0_-3px_0_0_var(--color-bright-cyan-glow-100),0_5px_0_0_var(--color-black-100)] active:translate-y-0.5 active:shadow-[-3px_0_0_0_var(--color-white),3px_0_0_0_var(--color-black-100),0_-2px_0_0_var(--color-muted-violet-blue-100),0_2px_0_0_var(--color-black-100)] md:h-14 md:w-14"
                    >
                      <GitHubIcon className="idle-icon-glitch size-7 transition-transform duration-150 ease-out group-hover:-translate-y-px group-active:translate-y-0.5 md:size-10" />
                    </a>
                    <a
                      href="#about"
                      aria-label="Go to about me"
                      className="group inline-flex h-11 w-11 items-center justify-center bg-midnight-blue-100 text-white shadow-[-3px_0_0_0_var(--color-white),3px_0_0_0_var(--color-black-100),0_-3px_0_0_var(--color-muted-violet-blue-100),0_4px_0_0_var(--color-black-100)] transition-[color,transform,background-color,box-shadow] duration-150 ease-out hover:-translate-y-px hover:bg-deep-electric-blue-100/35 hover:text-bright-cyan-glow-100 hover:shadow-[-3px_0_0_0_var(--color-white),3px_0_0_0_var(--color-black-100),0_-3px_0_0_var(--color-bright-cyan-glow-100),0_5px_0_0_var(--color-black-100)] active:translate-y-0.5 active:shadow-[-3px_0_0_0_var(--color-white),3px_0_0_0_var(--color-black-100),0_-2px_0_0_var(--color-muted-violet-blue-100),0_2px_0_0_var(--color-black-100)] md:h-14 md:w-14"
                    >
                      <LinkedInIcon className="idle-icon-glitch size-7 transition-transform duration-150 ease-out group-hover:-translate-y-px group-active:translate-y-0.5 md:size-10" />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="order-1 flex items-end justify-center self-stretch pl-4 sm:pl-6 md:pl-8 lg:order-2 lg:justify-end lg:pl-10">
              <div className="relative flex aspect-4/5 min-h-60 w-full max-w-84 items-end justify-center sm:min-h-75 sm:max-w-102 md:min-h-100 md:max-w-136 lg:h-full lg:min-h-144 lg:max-w-140 lg:aspect-auto">
                <div className="portrait-rect-glitch portrait-rect-glitch-a absolute bottom-0 right-0 h-[75%] w-[50%] bg-linear-to-b from-bright-cyan-glow-100 to-background/0 opacity-85" />
                <div className="portrait-rect-glitch portrait-rect-glitch-b absolute bottom-0 right-[20%] h-[90%] w-[60%] bg-linear-to-b from-bright-cyan-glow-100 to-background/0 opacity-75" />

                <div className="relative h-full w-full overflow-hidden [clip-path:polygon(16%_0%,100%_0%,100%_100%,0%_100%,0%_16%)]">
                  <div className="portrait-rect-glitch portrait-rect-glitch-c absolute bottom-[16%] left-0 h-[40%] w-[50%] bg-linear-to-b from-bright-cyan-glow-100 to-background/0" />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-40 bg-linear-to-t from-background via-background/75 to-transparent w-full" />
                  <Image
                    src="/images/me.png"
                    alt="Portrait of Martín Mendieta"
                    fill
                    priority
                    className="object-cover object-top"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
