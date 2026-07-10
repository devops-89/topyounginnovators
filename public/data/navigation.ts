import { ILink } from "@/utils/types";

export interface INavItem extends ILink {
  hasDropdown?: boolean;
  dropdownItems?: ILink[];
}

export const NAV_ITEMS: INavItem[] = [
  {
    label: "Global Headlines",
    href: "/#global-headlines",
  },
  {
    label: "What's the Idea",
    href: "/#idea",
  },
  {
    label: "Journey",
    href: "/#journey",
  },
  {
    label: "Awards",
    href: "/#awards",
  },
  {
    label: "Why Participate",
    href: "/#why-participate",
  },
  {
    label: "Competitions",
    href: "/#competitions",
  },
  {
    label: "Contact Us",
    href: "/#contact",
  },
];