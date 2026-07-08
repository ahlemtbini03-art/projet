import NewsList from "../components/NewsList";
import { news } from "@/data/news";

export const metadata = {
  title: "Catalogue | TechNews",
};

export default function CataloguePage() {
  return (
    <div className="py-6">
      <NewsList posts={news} />
    </div>
  );
}