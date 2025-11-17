"use client";
import React, { useTransition, useState } from "react";
import Image from "next/image";
import TabButton from "./TabButton";

const TAB_DATA = [
  {
    title: "Skills",
    id: "skills",
    content: (
      <div className="space-y-2">
        <p className="font-semibold text-lg">Technical Skills</p>

        <p>● Languages & Frameworks: Dart, Flutter, RESTful APIs</p>
        <p>● State Management: Provider, Riverpod, Bloc</p>
        <p>● Backend & Databases: Firebase (Firestore, Realtime DB), SQLite</p>
        <p>● Cloud Services: Firebase Cloud Functions, AWS (Basics)</p>
        <p>● Tools & Platforms: GitHub, Postman, CI/CD, App Deployment (Play Store & App Store)</p>
        <p>● Third-Party Integrations: Google Maps API, Payment Gateways, AI Models (Gemini, GPT)</p>

        <p className="font-semibold mt-4">Core Competencies:</p>
        <ul className="list-disc pl-5">
          <li>Building scalable and efficient mobile apps using Flutter.</li>
          <li>Strong understanding of mobile architecture and clean coding principles.</li>
          <li>Experience with complex API integrations and real-time data handling.</li>
          <li>Excellent debugging, optimization, and performance tuning.</li>
          <li>Quick learner with a passion for adopting new technologies.</li>
        </ul>
      </div>
    ),
  },
  {
    title: "Work Experience",
    id: "work-experience",
    content: (
      <div className="space-y-6">

        <div>
          <p className="font-bold">
            Flutter Developer – BrainX Technologies (April 2024 – Present)
          </p>
          <ul className="list-disc pl-5">
            <li>Working on advanced Flutter applications with scalable architectures.</li>
            <li>Building modern UI/UX and integrating real-time backend systems.</li>
            <li>Collaborating with cross-functional teams to deliver high-quality app features.</li>
            <li>Improving development workflows and contributing to performance optimization.</li>
          </ul>
        </div>

        <div>
          <p className="font-bold">
            Flutter Developer – Codexia Technologies, Lahore (May 2022 – May 2024)
          </p>
          <ul className="list-disc pl-5">
            <li>Developed client-based applications using Flutter with Firebase as backend.</li>
            <li>Worked extensively on Firebase Realtime Database for storing, fetching, and manipulating data.</li>
            <li>Integrated multiple REST APIs to enhance app functionality and user experience.</li>
            <li>Collaborated with PMs and QA teams to ensure timely delivery of high-quality projects.</li>
            <li>Handled app publishing and deployment on both Play Store & App Store.</li>
          </ul>
        </div>

        <div>
          <p className="font-bold">
            Flutter & Xamarin Developer – Sumato Solution, Lahore (April 2021 – May 2022)
          </p>
          <ul className="list-disc pl-5">
            <li>Worked on major Flutter and Xamarin projects for development and maintenance.</li>
            <li>Improved existing project architecture and optimized performance.</li>
            <li>Contributed to multiple releases within agile sprint cycles.</li>
          </ul>
        </div>

      </div>
    ),
  },
];


const AboutSection = () => {
  const [tab, setTab] = useState("skills");
  const [isPending, startTransition] = useTransition();

  const handleTabChange = (id) => {
    startTransition(() => {
      setTab(id);
    });
  };

  return (
    <section className="text-white" id="about">
      <div className="md:grid md:grid-cols-2 gap-8 items-center py-8 px-4 xl:gap-16 sm:py-16 xl:px-16">
        <Image src="/images/about-image.png" width={500} height={500} alt="About Me" />
        <div className="mt-4 md:mt-0 text-left flex flex-col h-full">
          <h2 className="text-4xl font-bold text-white mb-4">About Me</h2>
          <p className="text-base lg:text-lg">
            With 4 years of experience in native and cross-platform (Flutter) development, I have a proven track record
            of leading high-quality, scalable mobile applications across diverse domains. Currently serving as a Flutter
            Developer, I focus on driving innovation and fostering strong client relationships by consistently exceeding
            expectations. Whether it’s taking over an existing project, enhancing team resources, or creating a new
            application from scratch, I am adaptable, quality-driven, and detail-oriented.
          </p>
          <div className="flex flex-row justify-start mt-8">
            <TabButton
              selectTab={() => handleTabChange("skills")}
              active={tab === "skills"}
            >
              Skills
            </TabButton>
            <TabButton
              selectTab={() => handleTabChange("work-experience")}
              active={tab === "work-experience"}
            >
              Work Experience
            </TabButton>
          </div>
          <div className="mt-8">{TAB_DATA.find((t) => t.id === tab).content}</div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
