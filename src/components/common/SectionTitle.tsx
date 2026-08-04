interface Props {
  badge: string
  title: string
  description: string
}

export default function SectionTitle({
  badge,
  title,
  description,
}: Props) {
  return (
    <div className="mb-16 text-center">

      <span className="rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-700">
        {badge}
      </span>

      <h2 className="mt-6 text-4xl font-bold md:text-5xl">
        {title}
      </h2>

      <p className="mx-auto mt-4 max-w-2xl text-slate-600 leading-8">
        {description}
      </p>

    </div>
  )
}