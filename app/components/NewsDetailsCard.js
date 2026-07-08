import Image from "next/image";

export default function NewsDetailsCard({ post }) {
  const { image, category, title, content, author, publishedAt } = post;

  return (
    <article className="max-w-3xl mx-auto bg-white rounded-lg shadow-md overflow-hidden">
      <div className="relative w-full h-72 md:h-96">
        <Image src={image} alt={title} fill className="object-cover" priority />
      </div>

      <div className="p-6 md:p-8 flex flex-col gap-4">
        <span className="inline-block w-fit bg-primaire text-white text-xs font-itim px-3 py-1 rounded-full">
          {category}
        </span>

        <h1 className="font-itim text-2xl md:text-3xl text-gray-900">{title}</h1>

        <div className="flex items-center justify-between text-sm text-gray-500 font-merriweather border-b pb-4">
          <span>Par {author}</span>
          <span>{publishedAt}</span>
        </div>

        <p className="font-merriweather text-gray-700 leading-relaxed">{content}</p>
      </div>
    </article>
  );
}