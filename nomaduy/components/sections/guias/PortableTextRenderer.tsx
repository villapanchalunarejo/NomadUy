'use client'


import PreviewCard from '@/components/ui/PreviewCard'
import { useLocale } from 'next-intl'
import { localizeHref } from '@/lib/locale'
import { linkTarget } from '@/lib/link-target'
import { PortableText } from '@portabletext/react'
import type {
  PortableTextBlock,
  PortableTextComponentProps,
  PortableTextMarkComponentProps,
} from '@portabletext/react'
import Image from 'next/image'
import { urlFor } from '@/lib/sanity-url'

type CalloutBlock = {
  _type: 'callout'
  type: 'blue' | 'green' | 'gold'
  title?: string
  body?: string
}

type ImageBlock = {
  _type: 'image'
  asset: { _ref: string }
  alt?: string
  caption?: string
}

type LinkMark = {
  _type: 'link'
  href: string
  blank?: boolean
}

function LocalizedContentLink({ value, children }: PortableTextMarkComponentProps<LinkMark>) {
  const locale = useLocale()
  const href = localizeHref(value?.href ?? '#', locale)
  return (
    <a href={href} {...linkTarget(href)}>
      {children}
    </a>
  )
}

const components = {
  types: {
    image: ({ value }: { value: ImageBlock }) => (
      <figure className="guide-image">
        <Image
          src={urlFor(value).width(800).url()}
          alt={value.alt ?? ''}
          width={800}
          height={450}
          style={{ width: '100%', height: 'auto', borderRadius: 'var(--radius-md)' }}
        />
        {value.caption && <figcaption className="guide-image-caption">{value.caption}</figcaption>}
      </figure>
    ),
    callout: ({ value }: { value: CalloutBlock }) => (
      <div className={`info-box ${value.type}`}>
        {value.title && <strong>{value.title}</strong>}
        {value.body && <p>{value.body}</p>}
      </div>
    ),
  },
  marks: {
    link: LocalizedContentLink,
    code: ({ children }: PortableTextMarkComponentProps) => <code>{children}</code>,
  },
  block: {
    h2: ({ children }: PortableTextComponentProps<PortableTextBlock>) => (
      <h2 className="guide-h2">{children}</h2>
    ),
    h3: ({ children }: PortableTextComponentProps<PortableTextBlock>) => (
      <h3 className="guide-h3">{children}</h3>
    ),
    h4: ({ children }: PortableTextComponentProps<PortableTextBlock>) => (
      <h4 className="guide-h4">{children}</h4>
    ),
    blockquote: ({ children }: PortableTextComponentProps<PortableTextBlock>) => (
      <blockquote className="guide-blockquote">{children}</blockquote>
    ),
    normal: ({ children }: PortableTextComponentProps<PortableTextBlock>) => <p>{children}</p>,
  },
  list: {
    bullet: ({ children }: PortableTextComponentProps<PortableTextBlock>) => (
      <ul className="guide-list">{children}</ul>
    ),
    number: ({ children }: PortableTextComponentProps<PortableTextBlock>) => (
      <ol className="guide-list guide-list-ordered">{children}</ol>
    ),
  },
  listItem: {
    bullet: ({ children }: PortableTextComponentProps<PortableTextBlock>) => <li>{children}</li>,
    number: ({ children }: PortableTextComponentProps<PortableTextBlock>) => <li>{children}</li>,
  },
}

export default function PortableTextRenderer({ value }: { value: PortableTextBlock[] }) {
  const groups: { title?: PortableTextBlock; body: PortableTextBlock[] }[] = [{ body: [] }]
  for (const block of value) {
    if (block._type === 'block' && block.style === 'h2') groups.push({ title: block, body: [] })
    else groups[groups.length - 1].body.push(block)
  }
  return (
    <div className="portable-text">
      {groups.map(({ title, body }, n) => {
        const content = body.length ? <PortableText value={body} components={components} /> : null
        if (!title) return <div key={n}>{content}</div>
        const label = <PortableText value={[title]} components={components} />
        return body.length ? (
          <PreviewCard className="topic-fold" key={title._key || n} preview={body.flatMap(block=>block.children??[]).map(span=>typeof span.text==='string'?span.text:'').join(' ')}>
            <summary>{label}</summary>
            {content}
          </PreviewCard>
        ) : (
          <div key={n}>{label}</div>
        )
      })}
    </div>
  )
}
