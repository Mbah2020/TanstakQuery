'use client';
import Image from "next/image";
import { useQuery } from '@tanstack/react-query';



type Post = { 
  id: number;
  title: string;
  body: string;
};

const fetchPosts = async (): Promise<Post[]> => {
  const response = await fetch('https://jsonplaceholder.typicode.com/posts');
  if (!response.ok) {
    throw new Error('Network response was not ok');
  }
  return response.json();
};

export default function Home() {
  const { data, error ,isLoading} = useQuery<Post[]>({
    queryKey: ['posts'],
    queryFn : fetchPosts,
  });
  if (isLoading) {
    return <div>Loading...</div>
  }
  if (error instanceof Error) {
    return <div>Error: {error.message}</div>
  }
  
  return (
 
    <>
    <div>
      <h1>Posts</h1>
      <ul>
        {data?.map((post) => (
          <li key={post.id}>{post.title}</li>
        ))}
      </ul>
    </div>
    </>
  
  );
}

