import {
  Code,
  MapPin,
  Phone,
  Mail,
  Cake,
  Palette,
  Download,
} from "lucide-react";

import { motion } from "framer-motion";
import "./profile-roles.css";
import { useEffect, useState, type ReactNode } from "react";
import ProfileHeader from "./stamp-banner";
import indiaflag from "../assets/india-flag.png";
import pfp from "../assets/pfp.webp";

const indiaTime = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Kolkata",
  timeStyle: "medium",
});

function AuroraClock() {
  const [{ time, previous }, setClock] = useState(() => {
    const time = indiaTime.format(new Date());
    return { time, previous: time };
  });

  useEffect(() => {
    const timer = window.setInterval(() => {
      const time = indiaTime.format(new Date());
      setClock(current => ({ time, previous: current.time }));
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="profile-aurora overflow-hidden flex items-center justify-end px-2 @xs:px-4">
      <time dateTime={time} className="border border-white/20 bg-black/65 px-2 py-0.5 font-mono text-xs text-white">
        <span className="sr-only">{time} IST</span>
        <span aria-hidden="true" className="flex">
          {[...time].map((digit, index) => {
            const old = previous[index];
            if (digit === old) return <span key={index}>{digit}</span>;

            const rising = digit > old;
            return (
              <span key={index} className="grid">
                <span className="hidden motion-reduce:block">{digit}</span>
                <span className="h-[1lh] w-[1ch] overflow-hidden motion-reduce:hidden">
                  <motion.span
                    key={digit}
                    className="block whitespace-pre"
                    initial={{ y: rising ? "0%" : "-50%" }}
                    animate={{ y: rising ? "-50%" : "0%" }}
                    transition={{ duration: 0.36, ease: [0.22, 0.85, 0.28, 1] }}
                  >
                    {rising ? `${old}\n${digit}` : `${digit}\n${old}`}
                  </motion.span>
                </span>
              </span>
            );
          })}
          <span className="ml-[1ch]">IST</span>
        </span>
      </time>
    </div>
  );
}

const PersonalInfo = () => {
  return (
    <div className="flex w-full flex-row items-stretch justify-center">
      {/* Profile Image */}
      <div className="relative flex shrink-0 items-center avatar-divider border-r border-dashed border-divider">
        <div className="flex items-center justify-center rounded-full border-2 border-ring/50 p-1">
          <img
            src={pfp}
            alt="Avatar"
            className="size-24 rounded-full object-cover md:size-32"
          />

          <img
            src={indiaflag}
            alt="India Flag"
            className="absolute left-0 top-0 h-5 w-8 object-cover md:h-7 md:w-10"
          />
        </div>
      </div>

      {/* Personal Information */}
      <div className="@container grid min-w-0 flex-1 grid-rows-[1fr_1.35fr_1fr] divided-rows divide-y divide-dashed divide-divider">
        <AuroraClock />
        {/* Name and Resume */}
        <div className="flex items-center justify-between gap-1 px-2 py-1.5 @xs:px-4">
          <div className="flex min-w-0 items-center gap-2">
            {/* Availability Indicator */}
            <span className="relative flex size-1.5 shrink-0">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex size-1.5 rounded-full bg-emerald-500" />
            </span>

            <h1 className="playfair text-[clamp(1rem,9cqw,2.375rem)] font-semibold leading-none tracking-tight">
              Mihir Shiroya
            </h1>
          </div>

          <a
            href="https://drive.google.com/uc?export=download&id=1-84U2ViBGCYbEnX2QA5LcLzLvgkgVAGi"
            target="_blank"
            rel="noopener noreferrer"
            title="Download Resume"
            aria-label="Download Resume"
            className="inline-flex shrink-0 items-center justify-center rounded-md p-1.5 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            <Download className="size-4 md:size-5" />
          </a>
        </div>

        {/* Professional Title */}
        <div className="flex items-center pr-2 py-1 pl-[22px] @xs:pl-[30px]">
          <p className="profile-roles text-[clamp(0.875rem,6cqw,1.375rem)] font-medium leading-tight text-muted-foreground">
            <span className="sr-only">Full-Stack Developer and Design Engineer</span>
            <span aria-hidden="true">Full-Stack Developer</span>
            <span aria-hidden="true">Design Engineer</span>
            <span aria-hidden="true">UI Developer</span>
          </p>
        </div>
      </div>
    </div>
  );
};

const MoreInfo = () => {
  return (
    <div className="@container">
      <div className="my-2 grid w-full grid-cols-1 gap-x-3 gap-y-1 @min-[540px]:grid-cols-2">
        <RoleItem
          icon={<Code className="size-3.5 md:size-4" />}
          title="Full Stack Developer"
        />

        <RoleItem
          icon={<Palette className="size-3.5 md:size-4" />}
          title="Design Engineer"
        />

        <RoleItem
          icon={<MapPin className="size-3.5 md:size-4" />}
          title="Surat_Gujarat_India"
        />

        <RoleItem
          icon={<Phone className="size-3.5 md:size-4" />}
          title="97269 30172"
        />

        <RoleItem
          icon={<Mail className="size-3.5 md:size-4" />}
          title="Mihirshiroya785@gmail.com"
        />

        <RoleItem
          icon={<Cake className="size-3.5 md:size-4" />}
          title="1 May 2004"
        />
      </div>
    </div>
  );
};

const RoleItem = ({
  icon,
  title,
}: {
  icon: ReactNode;
  title: string;
}) => {
  return (
    <div className="flex w-full min-w-0 items-center gap-2.5 px-3 py-1.5">
      {/* Icon */}
      <div className="flex shrink-0 items-center justify-center rounded-full bg-background p-1.5 text-muted-foreground ring-1 ring-primary/20">
        {icon}
      </div>

      {/* Text */}
      <span className="min-w-0 break-words text-sm font-medium leading-normal text-muted-foreground md:text-base">
        {title}
      </span>
    </div>
  );
};

export { ProfileHeader, PersonalInfo, MoreInfo };