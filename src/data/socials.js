import { Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "../components/BrandIcons";

export const email = "lynmurathimi@gmail.com";

export const socials = [
  { label: "Email", href: "mailto:lynmurathimi@gmail.com", Icon: Mail, external: false },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/lynettemurathimi/", Icon: LinkedinIcon, external: true},
  { label: "GitHub", href: "https://github.com/LynWM", target:"_blank", Icon: GithubIcon, external: true },
];