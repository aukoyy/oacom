import { ExternalLink } from "@/app/components/ExternalLink";
import { isExternalUrl } from "@/lib/mdx";
import type { ComponentPropsWithoutRef } from "react";

function MdxLink({
  href = "",
  children,
  ...props
}: ComponentPropsWithoutRef<"a">) {
  if (isExternalUrl(href)) {
    return (
      <ExternalLink href={href} {...props}>
        {children}
      </ExternalLink>
    );
  }
  return (
    <a href={href} {...props}>
      {children}
    </a>
  );
}

export const mdxComponents = { a: MdxLink };
