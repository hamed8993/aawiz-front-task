import { Card } from "../components/ui/card/card";

async function getData() {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts");
  return res.json();
}

export default async function Dashboard() {
  const posts = await getData();

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {posts.slice(0, 6).map((post: any) => (
          <Card key={post.id} className="p-4">
            <h3 className="font-semibold">{post.title}</h3>
            <p className="text-gray-600 mt-2">{post.body}</p>
          </Card>
        ))}
      </div>
    </div>
  );
}
