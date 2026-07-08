import NewsDetailsCard from "../../components/NewsDetailsCard";
import { news } from "@/data/news";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return news.map((post) => ({ id: String(post.id) }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const post = news.find((p) => String(p.id) === String(id));
  return { title: post ? `${post.title} | TechNews` : "Actualité introuvable" };
}

export default async function NewsDetailsPage({ params }) {
  const { id } = await params;
  const post = news.find((p) => String(p.id) === String(id));

  if (!post) {
    notFound();
  }

  return (
    <div className="py-10 px-4">
      <NewsDetailsCard post={post} />
    </div>
  );
}