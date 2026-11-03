import React, { ComponentPropsWithoutRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { highlight } from 'sugar-high';

type HeadingProps = ComponentPropsWithoutRef<'h1'>;
type ParagraphProps = ComponentPropsWithoutRef<'p'>;
type ListProps = ComponentPropsWithoutRef<'ul'>;
type ListItemProps = ComponentPropsWithoutRef<'li'>;
type AnchorProps = ComponentPropsWithoutRef<'a'>;
type BlockquoteProps = ComponentPropsWithoutRef<'blockquote'>;

const components = {
  h1: (props: HeadingProps) => (
    <h1 className="font-medium mb-0 text-[3rem] font-serif" {...props} />
  ),
  h2: (props: HeadingProps) => (
    <h2
      className="text-zinc-100 font-medium mt-10 mb-4"
      {...props}
    />
  ),
  h3: (props: HeadingProps) => (
    <h3
      className="text-zinc-200 font-medium mt-8 mb-3"
      {...props}
    />
  ),
  h4: (props: HeadingProps) => <h4 className="text-zinc-200 font-medium mt-6 mb-2" {...props} />,
  p: (props: ParagraphProps) => (
    <p className="text-zinc-400 leading-relaxed mb-4" {...props} />
  ),
  ol: (props: ListProps) => (
    <ol
      className="text-zinc-400 list-decimal pl-5 space-y-2 mb-4"
      {...props}
    />
  ),
  ul: (props: ListProps) => (
    <ul
      className="text-zinc-400 list-disc pl-5 space-y-2 mb-4"
      {...props}
    />
  ),
  li: (props: ListItemProps) => <li className="pl-1 leading-relaxed" {...props} />,
  em: (props: ComponentPropsWithoutRef<'em'>) => (
    <em className="font-medium" {...props} />
  ),
  strong: (props: ComponentPropsWithoutRef<'strong'>) => (
    <strong className="text-zinc-200 font-medium" {...props} />
  ),
  a: ({ href, children, ...props }: AnchorProps) => {
    const className =
      'text-blue-500 hover:text-blue-700 dark:text-gray-400 hover:dark:text-gray-300 dark:underline dark:underline-offset-2 dark:decoration-gray-800';
    if (href?.startsWith('/')) {
      return (
        <Link href={href} className={className} {...props}>
          {children}
        </Link>
      );
    }
    if (href?.startsWith('#')) {
      return (
        <a href={href} className={className} {...props}>
          {children}
        </a>
      );
    }
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
        {...props}
      >
        {children}
      </a>
    );
  },
  code: ({ children, ...props }: ComponentPropsWithoutRef<'code'>) => {
    const codeHTML = highlight(children as string);
    return <code dangerouslySetInnerHTML={{ __html: codeHTML }} {...props} />;
  },
  Table: ({ data }: { data: { headers: string[]; rows: string[][] } }) => (
    <table className="w-full text-sm text-left text-gray-800 dark:text-zinc-300 my-4">
      <thead className="border-b border-gray-200 dark:border-zinc-700">
        <tr>
          {data.headers.map((header, index) => (
            <th key={index} className="py-2 pr-6 font-medium text-gray-900 dark:text-zinc-100">{header}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {data.rows.map((row, index) => (
          <tr key={index} className="border-b border-gray-100 dark:border-zinc-800">
            {row.map((cell, cellIndex) => (
              <td key={cellIndex} className="py-2 pr-6 text-sm first:font-mono first:text-xs">{cell}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  ),
  img: ({ src, alt }: ComponentPropsWithoutRef<'img'>) => (
    <Image
      src={src as string ?? ''}
      alt={alt ?? ''}
      width={600}
      height={400}
      className="rounded-lg w-full max-w-lg my-4"
      unoptimized
    />
  ),
  blockquote: (props: BlockquoteProps) => (
    <blockquote
      className="ml-[0.075em] border-l-3 border-gray-300 pl-4 text-gray-700 dark:border-zinc-600 dark:text-zinc-300"
      {...props}
    />
  ),
};

declare global {
  type MDXProvidedComponents = typeof components;
}

export function useMDXComponents(): MDXProvidedComponents {
  return components;
}
