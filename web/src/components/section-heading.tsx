type SectionHeadingProps = {
  eyebrow: string
  heading: string
  intro?: string
  as?: 'h1' | 'h2'
}

export function SectionHeading({eyebrow, heading, intro, as: Tag = 'h2'}: SectionHeadingProps) {
  return (
    <div className="mb-10 max-w-[640px]">
      <p className="eyebrow">{eyebrow}</p>
      <Tag className={Tag === 'h1' ? 'heading-1' : 'heading-2'}>{heading}</Tag>
      {intro && <p className="text-muted">{intro}</p>}
    </div>
  )
}
