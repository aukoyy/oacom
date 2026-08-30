"use client";

import Image from "next/image";
import Link from "next/link";
import { ExternalLinkIcon } from "../components/icons";

export default function About() {
  return (
    <div className="flex justify-center mt-18">
      <main className="">
        <h1 className="text-4xl font-bold">About</h1>

        <div className="flex flex-col mt-12 lg:flex-row-reverse">
          <div className="relative w-full h-[400px] mb-8 lg:w-[750px] lg:h-[750px] lg:mb-0 lg:ml-32">
            <Image
              src="/profile-me-24-min.jpg"
              alt="About Me"
              fill
              className="object-cover rounded-lg shadow-lg"
            />
          </div>
          <div className="w-full space-y-6 lg:w-1/2">
            <p>Hi! I'm Øyvind</p>
            <p>
              I'm an AWS Cloud and Platform Engineer with a passion for building
              tools and infrastructure that help others move faster.
            </p>
            <p>
              I design and develop secure, scalable internal platforms on AWS
              that make cloud development simpler, safer, and more enjoyable for
              engineering teams.
            </p>

            <section className="mt-12 space-y-8">
              <div></div>

              <div>
                <h2 className="text-2xl font-light text-slate-700">
                  Recent Work Experience
                </h2>
                <h3 className="mt-4 text-lg">Platform Engineer</h3>
                <p>
                  Flowcase <br />
                  <span className="text-gray-500">Sep 2026 - now</span>
                </p>
                <h3 className="mt-4 text-lg">Senior Developer</h3>
                <p>
                  Fremtind <br />
                  <span className="text-gray-500">Aug 2024 - Feb 2026</span>
                </p>
              </div>
              <div>
                <h2 className="my-2 text-2xl font-light text-slate-700">
                  Certifications
                </h2>
                <ul className="space-y-1 list-disc list-inside">
                  <li>AWS Certified Solutions Architect - Associate</li>
                  <li>AWS Certified Developer - Associate</li>
                </ul>
              </div>
              <div>
                <h2 className="my-2 text-2xl font-light text-slate-700">
                  Education
                </h2>
                <h3 className="mt-4 text-lg">Bachelor of Informatics</h3>
                <p>
                  Norwegian University of Science and Technology (NTNU) <br />
                  <span className="text-gray-500">2016 - 2019</span>
                </p>
              </div>
              <Link
                href="/about/oyvind-aukner-cv.pdf"
                target="_blank"
                className="hidden space-x-1 text-lg font-semibold cursor-pointer link"
                // className="flex space-x-1 text-lg font-semibold cursor-pointer link"
              >
                <p>View resume</p>
                <ExternalLinkIcon />
              </Link>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
}
