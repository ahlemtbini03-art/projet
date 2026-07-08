import NewsList from "../components/NewsList";
import { news } from "@/data/news";

export const metadata = {
  title: "Actualités | TechNews",
};

export default function NewsPage() {
  return (
    <div className="py-6">
      <NewsList posts={news} />
    </div>
  );
}