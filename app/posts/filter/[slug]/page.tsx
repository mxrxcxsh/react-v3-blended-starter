import { fetchPosts } from '@/lib/api';
import { dehydrate, HydrationBoundary, QueryClient } from '@tanstack/react-query';
import PostsClient from './Posts.client';

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const userId = slug;

  const queryClient = new QueryClient();
  await queryClient.prefetchQuery({
    queryKey: ['posts', { searchText: '', page: 1, userId }],
    queryFn: () => fetchPosts({ searchText: '', page: 1, userId }),
  });
  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <PostsClient userId={userId} />
    </HydrationBoundary>
  );
}
