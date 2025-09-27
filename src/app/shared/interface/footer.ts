export interface Contact {
  icon: string;
  text: string;
}

export interface Social {
  icon: string;
  link: string;
}

export interface LinkItem {
  label: string;
  href: string;
}

export interface LinkSection {
  title: string;
  items: LinkItem[];
}