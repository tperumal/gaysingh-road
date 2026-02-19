import Link from "next/link";
import Image from "next/image";
import { MDXRemote } from "next-mdx-remote/rsc";
import React from "react";

function CustomLink(
  props: React.AnchorHTMLAttributes<HTMLAnchorElement> & { href?: string }
) {
  const href = props.href ?? "";

  if (href.startsWith("/")) {
    return <Link href={href} {...props} />;
  }
  if (href.startsWith("#")) {
    return <a {...props} />;
  }
  return <a target="_blank" rel="noopener noreferrer" {...props} />;
}

function PullQuote({
  children,
  attribution,
}: {
  children: React.ReactNode;
  attribution?: string;
}) {
  return (
    <div className="pull-quote">
      <div>{children}</div>
      {attribution && <cite>{attribution}</cite>}
    </div>
  );
}

function FullBleedImage({
  src,
  alt,
  caption,
}: {
  src: string;
  alt: string;
  caption?: string;
}) {
  return (
    <div className="full-bleed">
      <Image
        src={src}
        alt={alt}
        width={1920}
        height={1080}
        className="w-full h-auto object-cover"
      />
      {caption && <p className="caption">{caption}</p>}
    </div>
  );
}

function Caption({ children }: { children: React.ReactNode }) {
  return (
    <figcaption className="text-sm text-muted mt-2 text-center italic">
      {children}
    </figcaption>
  );
}

function ImagePlaceholder({
  aspect = "16/9",
  caption,
}: {
  aspect?: string;
  caption?: string;
}) {
  return (
    <figure className="my-8">
      <div
        className="bg-surface-raised border border-border/50 rounded flex items-center justify-center text-muted text-sm"
        style={{ aspectRatio: aspect }}
      >
        Image placeholder
      </div>
      {caption && (
        <figcaption className="text-sm text-muted mt-2 text-center italic">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

function slugify(str: string) {
  return str
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, "-")
    .replace(/&/g, "-and-")
    .replace(/[^\w\-]+/g, "")
    .replace(/\-\-+/g, "-");
}

function createHeading(level: number) {
  const Heading = ({ children }: { children: React.ReactNode }) => {
    const slug = slugify(String(children));
    return React.createElement(
      `h${level}`,
      { id: slug },
      [
        React.createElement("a", {
          href: `#${slug}`,
          key: `link-${slug}`,
          className: "anchor",
        }),
      ],
      children
    );
  };
  Heading.displayName = `Heading${level}`;
  return Heading;
}

const components = {
  h1: createHeading(1),
  h2: createHeading(2),
  h3: createHeading(3),
  h4: createHeading(4),
  a: CustomLink,
  PullQuote,
  FullBleedImage,
  Caption,
  ImagePlaceholder,
};

export function CustomMDX(props: { source: string }) {
  return (
    <MDXRemote
      {...props}
      components={{ ...components }}
    />
  );
}
