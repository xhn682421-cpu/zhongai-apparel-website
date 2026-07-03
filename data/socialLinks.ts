export type SocialLink = {
  id: "instagram" | "facebook" | "linkedin" | "whatsapp" | "email";
  label: string;
  href: string;
  displayValue: string;
};

export const socialLinks: SocialLink[] = [
  {
    id: "instagram",
    label: "Instagram",
    href: "https://www.instagram.com/",
    displayValue: "@yourinstagram",
  },
  {
    id: "facebook",
    label: "Facebook",
    href: "https://www.facebook.com/",
    displayValue: "Your Facebook page",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    href: "https://www.linkedin.com/",
    displayValue: "Your LinkedIn page",
  },
  {
    id: "whatsapp",
    label: "WhatsApp",
    href: "https://wa.me/000000000000",
    displayValue: "+00 000 000 0000",
  },
  {
    id: "email",
    label: "Email",
    href: "mailto:sales@yourdomain.com",
    displayValue: "sales@yourdomain.com",
  },
];
