import { BookOpen, FolderGit2, House, Mail, Newspaper, User, type LucideIcon } from 'lucide-react';

export interface NavItem {
  label: string;
  to: string;
  icon: LucideIcon;
}

/** Main navigation, in display order. */
export const navItems: NavItem[] = [
  { label: 'Home', to: '/', icon: House },
  { label: 'About', to: '/about', icon: User },
  { label: 'Projects', to: '/projects', icon: FolderGit2 },
  { label: 'Publications', to: '/publications', icon: BookOpen },
  { label: 'Blog', to: '/blog', icon: Newspaper },
  { label: 'Contact', to: '/contact', icon: Mail },
];
