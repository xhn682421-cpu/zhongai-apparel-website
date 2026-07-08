export type SocialLink = {
  id: "instagram" | "facebook" | "linkedin" | "whatsapp" | "email";
  label: string;
  href: string;
  displayValue: string;
  enabled: boolean;
};

export const socialLinks: SocialLink[] = [
  {
    id: "instagram",
    label: "Instagram",
    href: "",
    displayValue: "",
    enabled: false,
  },
  {
    id: "facebook",
    label: "Facebook",
    href: "",
    displayValue: "",
    enabled: false,
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    href: "",
    displayValue: "",
    enabled: false,
  },
  {
    id: "whatsapp",
    label: "WhatsApp",
    href: "",
    displayValue: "",
    enabled: false,
  },
  {
    id: "email",
    label: "Email",
    href: "",
    displayValue: "",
    enabled: false,
  },
];

export const activeSocialLinks = socialLinks.filter(
  (item) => item.enabled && item.href && item.displayValue,
);
