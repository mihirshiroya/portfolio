import {
  Code,
  MapPin,
  Phone,
  Mail,
  Cake,
  Palette,
  Download,
} from "lucide-react";

import "./profile-roles.css";
import type { ReactNode } from "react";
import ProfileHeader from "./stamp-banner";
import indiaflag from "../assets/india-flag.png";
import pfp from "../assets/pfp.webp";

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
      <div className="flex min-w-0 flex-1 flex-col divided-rows divide-y divide-dashed divide-divider">
        {/* Dotted Background */}
        <div
          className="relative hidden w-full flex-1 bg-transparent md:block
          [background-image:radial-gradient(#444000_1px,transparent_1px)]
          [background-size:10px_10px]"
        />

        {/* Name and Resume */}
        <div className="flex items-center justify-between gap-2 px-3 py-1.5">
          <div className="flex min-w-0 items-center gap-2">
            {/* Availability Indicator */}
            <span className="relative flex size-1.5 shrink-0">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex size-1.5 rounded-full bg-emerald-500" />
            </span>

            <h1 className="playfair text-xl font-semibold leading-tight md:text-2xl">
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
        <div className="flex items-center px-3 py-2 pl-6">
          <p className="profile-roles text-xs font-medium leading-relaxed text-muted-foreground md:text-sm">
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