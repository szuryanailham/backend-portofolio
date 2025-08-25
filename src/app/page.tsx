import Image from "next/image";
import ImageProfile from "../image/ilham.png";
import { SiLaravel, SiNestjs, SiNextdotjs, SiMysql, SiMongodb, SiExpress, SiGmail } from "react-icons/si";
import { FaInstagram, FaLinkedin, FaWhatsapp } from "react-icons/fa";
import { Progress } from "@/components/ui/progress";
import Zoom from "react-medium-image-zoom";
import "react-medium-image-zoom/dist/styles.css";
import certificate1 from "../image/sertificate/Decoding-dasar-javascript.jpg";
import certificate2 from "../image/sertificate/Decoding-web-javascript.jpg";
import certificate3 from "../image/sertificate/Freecodecamp_backend.png";
import certificate4 from "../image/sertificate/Golang_basic.jpg";
import certificate5 from "../image/sertificate/Winnership.jpg";
import certificate7 from "../image/sertificate/besic javascript.jpg";
import certificate8 from "../image/sertificate/msib2.jpg";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import certificate6 from "../image/sertificate/msib.jpeg";
import porto1 from "../image/Porto/stokflow.png";
import porto2 from "../image/Porto/portofolio_1.png";
import porto3 from "../image/Porto/skripsi.png";
import porto4 from "../image/Porto/portofolio_3.png";
import porto5 from "../image/Porto/portofolio_2.png";

import { Button } from "@/components/ui/button";

export default function Home() {
  const contacts = [
    {
      name: "Gmail",
      icon: <SiGmail />,
      url: "szuryanailham090102@gmail.com",
      color: "bg-red-500",
    },
    {
      name: "Instagram",
      icon: <FaInstagram />,
      url: "https://instagram.com/iamsuryana_",
      color: "bg-pink-500",
    },
    {
      name: "LinkedIn",
      icon: <FaLinkedin />,
      url: "https://linkedin.com/in/ilhamsuryana",
      color: "bg-blue-600",
    },
    {
      name: "WhatsApp",
      icon: <FaWhatsapp />,
      url: "https://wa.me/6285853438903",
      color: "bg-green-500",
    },
  ];

  const certificates = [
    { src: certificate1, alt: "Dicoding Web Beginner Certificate" },
    { src: certificate2, alt: "Dicoding Web JavaScript Certificate" },
    { src: certificate3, alt: "FreeCodeCamp Backend Certificate" },
    { src: certificate4, alt: "Golang Basic Certificate" },
    { src: certificate5, alt: "Winnership Certificate" },
    { src: certificate6, alt: "MSIB Certificate" },
    { src: certificate7, alt: "Hacker rank Javascript Basic" },
    { src: certificate8, alt: "Transkip Nilai MSIB" },
  ];

  const projects = [
    {
      title: "Stokflow APP",
      description: "MERN (MySQL, Express, React, Next, Prisma ORM)",
      shortDesc:
        "StockFlow is a streamlined web-based application meticulously designed to simplify stock management for Micro, Small, and Medium Enterprises (MSMEs). Forget the hassle of manual record-keeping; StockFlow empowers business owners and their teams to gain real-time clarity and control over their inventory, ensuring they never miss a sale due to unexpected stockouts.",
      image: porto1,
      github: "https://github.com/szuryanailham/StokFlow-API",
      docs: "https://www.notion.so/StockFlow-General-Documentation-of-MSME-Stock-Management-VERSION-1-0-224f6694a17c80719c59e5d94b918dc2?source=copy_link",
      demo: "https://stokflow-frontend.vercel.app",
    },
    {
      title: "Learning Course Ruang Edit",
      description: "Laravel, React, Typescript ",
      shortDesc:
        " Ruang Edit is an online learning platform built as a forum for creative young people in Indonesia. The website was developed by *Yayasan Ruang Edit* with the aim of encouraging the younger generation to continue to develop, innovate, and improve their skills in the creative field.",
      image: porto2,
      github: "https://github.com/szuryanailham/BISMILLAH-RUANG_EDIT",
      docs: "https://www.notion.so/Ruang-Edit-1e6f6694a17c80499232f5f667187180?source=copy_link",
      demo: "",
    },
    {
      title: "Final Project University - Tiket ID REST API ",
      description: "Laravel, UnitTesting, Postman ",
      shortDesc: "This final thesis, completed as a requirement for graduation, involves the development of an online ticket reservation system built with Laravel, with API testing and documentation conducted using Postman",
      image: porto3,
      github: "https://github.com/szuryanailham/Skripsi_Laravel",
      docs: "https://lunar-water-921818.postman.co/workspace/24ea6b5b-ab0d-4022-8758-01a96053d80b/team-quickstart",
      demo: "",
    },
    {
      title: "contributor SUMU project - Backend Dev PT Wesclic Indonesia ",
      description: "Laravel, Postman ",
      shortDesc: "Contributed to the SUMU project by developing and managing APIs for seamless integration with mobile applications, working closely with the mobile development team.",
      image: porto4,
      github: "",
      docs: "",
      demo: "https://sumu.or.id/",
    },

    {
      title: "contributor Zendo project - Backend Dev PT Wesclic Indonesia ",
      description: "Laravel, Postman ",
      shortDesc: "Contributed to the ZENDO project by developing and managing the admin dashboard to streamline the registration process for new drivers.",
      image: porto5,
      github: "",
      docs: "",
      demo: "https://zendo.id/",
    },
  ];
  return (
    <div>
      {/* Home Section */}
      <section className="p-10">
        <div id="Home" className="w-full py-12 flex flex-col-reverse md:flex-row items-center gap-10">
          {/* Text Content */}
          <div className="w-full md:w-1/2 text-center md:text-left flex flex-col items-center md:items-start">
            {/* Title */}
            <h1 className="w-full md:w-[90%] split text-[40px] md:text-[60px] font-extrabold leading-tight">
              <span className="text-secondColor">
                <span className="text-[#2196F3]">Building</span> Robust Systems with Every <span className="text-[#502499]">Line of Logic</span>
              </span>
            </h1>

            {/* Description */}
            <p className="w-full max-w-3xl mt-5 font-normal text-base md:text-md md:pl-3 font-Trap leading-relaxed text-gray-300">
              I am a Junior Back End Developer focused on building modern and responsive web applications using JavaScript and Laravel.
              <br className="hidden md:block" />
              <br className="hidden md:block" />
              I have experience developing end-to-end applications with React on the frontend and Laravel, Node.js with Express on the backend.
              <br className="hidden md:block" />
              <br className="hidden md:block" />
              Additionally, I’m proficient in managing data using MySQL, PostgreSQL, and MongoDB to ensure performance and scalability.
            </p>

            <div className="mt-8 flex flex-wrap justify-center md:justify-start gap-5">
              <SiLaravel className="text-red-500 text-4xl hover:scale-110 transition-transform duration-300" />
              <SiExpress className="text-white text-4xl hover:scale-110 transition-transform duration-300" />
              <SiNestjs className="text-pink-600 text-4xl hover:scale-110 transition-transform duration-300" />
              <SiNextdotjs className="text-white text-4xl hover:scale-110 transition-transform duration-300" />
              <SiMysql className="text-blue-500 text-4xl hover:scale-110 transition-transform duration-300" />
              <SiMongodb className="text-green-500 text-4xl hover:scale-110 transition-transform duration-300" />
            </div>
          </div>

          {/* Image + Info */}
          {/* Image + Info */}
          <div className="w-full md:w-1/2 flex flex-col items-center justify-center px-10 text-center">
            <div className="w-80 h-96 md:w-96 md:h-[28rem] rounded-2xl overflow-hidden shadow-lg ring-1 ring-slate-100 dark:ring-0">
              <Image src={ImageProfile} alt="Ilham Suryana" className="w-full h-full object-cover" loading="lazy" />
            </div>
            <h2 className="mt-5 text-2xl font-bold text-white">Ilham Suryana</h2>
            <p className="text-gray-400">Junior Back End Developer</p>
          </div>
        </div>
      </section>

      {/* donwload my-resume */}
      <section className="w-full min-h-screen flex flex-col items-center justify-center px-4 gap-8">
        {/* Paragraf */}
        <p className="max-w-3xl text-center font-Trap font-normal text-base md:text-lg leading-relaxed text-gray-300">
          I am passionate about building efficient, secure, and scalable applications. My work is driven by curiosity and the constant desire to improve both in technical expertise and in delivering exceptional user experiences. I love
          collaborating with teams and bringing ideas to life through clean and maintainable code.
        </p>

        {/* Tombol Download Resume */}
        <a
          href="/my-resume.pdf"
          download
          className="inline-flex items-center gap-3 px-8 py-4 rounded-2xl
               bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-600
               text-white font-semibold text-lg tracking-wide
               shadow-lg backdrop-blur-md border border-white/20
               hover:shadow-[0_0_20px_rgba(59,130,246,0.7)]
               hover:scale-105 transition-all duration-300 ease-out"
        >
          {/* Icon Download */}
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M7 10l5 5m0 0l5-5m-5 5V4" />
          </svg>
          <span>Download Resume</span>
        </a>
      </section>
      {/* Bar Skill */}
      <section className="py-12">
        <div className="max-w-xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-2">Technical Skills</h2>
          <p className="text-gray-500 mb-8">A showcase of my expertise in various programming languages, frameworks, and databases.</p>
        </div>

        <div className="space-y-6 max-w-xl mx-auto">
          {/* React */}
          <div>
            <div className="flex justify-between mb-1">
              <span className="font-medium">React</span>
              <span className="text-sm text-gray-500">90%</span>
            </div>
            <Progress value={90} className="[&>div]:bg-blue-500" />
          </div>

          {/* Laravel */}
          <div>
            <div className="flex justify-between mb-1">
              <span className="font-medium">Laravel</span>
              <span className="text-sm text-gray-500">85%</span>
            </div>
            <Progress value={85} className="[&>div]:bg-red-500" />
          </div>

          {/* Golang */}
          <div>
            <div className="flex justify-between mb-1">
              <span className="font-medium">Golang</span>
              <span className="text-sm text-gray-500">70%</span>
            </div>
            <Progress value={70} className="[&>div]:bg-yellow-500" />
          </div>
          {/* Express */}
          <div>
            <div className="flex justify-between mb-1">
              <span className="font-medium">Express</span>
              <span className="text-sm text-gray-500">85%</span>
            </div>
            <Progress value={85} className="[&>div]:bg-yellow-500" />
          </div>

          {/* MySQL */}
          <div>
            <div className="flex justify-between mb-1">
              <span className="font-medium">MySQL</span>
              <span className="text-sm text-gray-500">80%</span>
            </div>
            <Progress value={80} className="[&>div]:bg-green-500" />
          </div>

          {/* MongoDB */}
          <div>
            <div className="flex justify-between mb-1">
              <span className="font-medium">MongoDB</span>
              <span className="text-sm text-gray-500">75%</span>
            </div>
            <Progress value={75} className="[&>div]:bg-emerald-500" />
          </div>

          {/* PostgreSQL */}
          <div>
            <div className="flex justify-between mb-1">
              <span className="font-medium">PostgreSQL</span>
              <span className="text-sm text-gray-500">58%</span>
            </div>
            <Progress value={58} className="[&>div]:bg-purple-500" />
          </div>
        </div>
      </section>
      {/* Sertificate with light box zoom */}
      <section className="py-12 w-full">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-4">My Certificates</h2>
          <p className="text-center text-muted-foreground mb-8">A showcase of my professional certifications and achievements.</p>

          {/* Masonry layout */}
          <div className="columns-1 sm:columns-2 md:columns-3 gap-6">
            {certificates.map((cert, index) => (
              <div key={index} className="mb-6 break-inside-avoid">
                <Zoom>
                  <Image src={cert.src} alt={cert.alt} width={500} height={350} className="rounded-lg cursor-zoom-in w-full h-auto" />
                </Zoom>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* project portofolio */}
      <section>
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold">My Projects</h2>
          <p className="text-gray-600">A collection of my best development and design works</p>
        </div>

        <div className="flex flex-wrap justify-center gap-6 py-10">
          {projects.map((project, index) => (
            <Card key={index} className="w-full max-w-md shadow-lg bg-transparent text-white">
              <CardHeader>
                <Zoom key={index}>
                  <Image src={project.image || "/images/placeholder.jpg"} alt="Gambar" width={600} height={400} />
                </Zoom>

                <CardTitle className="mt-4">{project.title}</CardTitle>
                <CardDescription>{project.description}</CardDescription>
              </CardHeader>

              <CardContent>
                <p className="text-sm text-gray-300">{project.shortDesc}</p>
              </CardContent>

              <CardFooter className="flex gap-3 items-center justify-evenly">
                {project.github ? (
                  <Button asChild variant="secondary">
                    <a href={project.github} target="_blank" rel="noopener noreferrer">
                      GitHub
                    </a>
                  </Button>
                ) : null}

                {project.docs ? (
                  <Button asChild variant="secondary">
                    <a href={project.docs} target="_blank" rel="noopener noreferrer">
                      Documentation
                    </a>
                  </Button>
                ) : null}

                {project.demo ? (
                  <Button asChild>
                    <a href={project.demo} target="_blank" rel="noopener noreferrer">
                      Live Demo
                    </a>
                  </Button>
                ) : null}
              </CardFooter>
            </Card>
          ))}
        </div>
      </section>

      <div className="min-h-screen flex flex-col items-center justify-center p-6">
        {/* Title CTA */}
        <h1 className="text-4xl font-bold mb-8 text-white">Contact Me</h1>

        {/* Social Buttons */}
        <div className="grid grid-cols-2 gap-6 sm:grid-cols-4">
          {contacts.map((contact) => (
            <a
              key={contact.name}
              href={contact.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`${contact.color} flex flex-col items-center justify-center rounded-2xl p-6 text-white text-3xl transition-transform duration-300 hover:scale-110 hover:rotate-6 shadow-lg`}
            >
              {contact.icon}
              <span className="mt-2 text-base font-semibold">{contact.name}</span>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
