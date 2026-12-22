import Link from "next/link";

import { Button } from "@/components/ui/button";

type SectionNavProps = {
  links: { href: string; label: string }[];
};

function SectionNav({ links }: SectionNavProps) {
  return (
    <nav className="flex flex-wrap gap-2 border-b pb-3">
      {links.map((link) => (
        <Button
          key={link.href}
          variant="ghost"
          nativeButton={false}
          render={<Link href={link.href} />}
        >
          {link.label}
        </Button>
      ))}
    </nav>
  );
}

export default SectionNav;
