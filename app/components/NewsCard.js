import Image from "next/image";
import Link from "next/link";

export default function NewsCard({ post }) {
  const { id, image, category, title, excerpt, author, publishedAt } = post;

  return (
    <article className="bg-white rounded-lg shadow-md overflow-hidden flex flex-col">
      <div className="relative w-full h-48">
        <Image src={image} alt={title} fill className="object-cover" />
      </div>

      <div className="p-4 flex flex-col gap-2 flex-1">
        <span className="inline-block w-fit bg-primaire text-white text-xs font-itim px-3 py-1 rounded-full">
          {category}
        </span>

        <h3 className="font-itim text-lg text-gray-900">{title}</h3>

        <p className="font-merriweather text-sm text-gray-600 flex-1">{excerpt}</p>

        <div className="flex items-center justify-between text-xs text-gray-500 font-merriweather">
          <span>{author}</span>
          <span>{publishedAt}</span>
        </div>

        <Link
          href={`/news/${id}`}
          className="mt-2 inline-block text-center bg-secondaire text-white font-itim px-4 py-2 rounded-md hover:opacity-90 transition"
        >
          Lire la suite
        </Link>
      </div>
    </article>
  );
}