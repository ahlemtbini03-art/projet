import NewsCard from "./NewsCard";

export default function NewsList({ posts }) {
  return (
    <section className="max-w-6xl mx-auto px-4 py-10">
      <h2 className="font-itim text-3xl text-center text-primaire mb-8">
        Dernières Actualités
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {posts.map((post) => (
          <NewsCard key={post.id} post={post} />
        ))}
      </div>
    </section>
  );
}