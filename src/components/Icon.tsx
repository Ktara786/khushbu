import { ArrowUpRight, ClipboardList, Code2, Compass, Gauge, Github, Layers, LayoutTemplate, Linkedin, Mail, MapPin, MessagesSquare, Phone, PenTool, Rocket, Server, ShoppingBag, Sparkles, Target, Users, Workflow, Briefcase, Globe, Database, Terminal, type LucideProps } from "lucide-react";
import type { ComponentType } from "react";

/** Add an icon here once, then reference it by name from portfolio.json. */
const icons: Record<string, ComponentType<LucideProps>> = {
  ArrowUpRight, ClipboardList, Code2, Compass, Gauge, Github, Layers, LayoutTemplate, Linkedin, Mail, MapPin, MessagesSquare, Phone, PenTool, Rocket, Server, ShoppingBag, Sparkles, Target, Users, Workflow, Briefcase, Globe, Database, Terminal,
};

export function Icon({ name, ...props }: { name?: string } & LucideProps) {
  const Cmp = (name && icons[name]) || Code2;
  return <Cmp aria-hidden="true" {...props} />;
}
