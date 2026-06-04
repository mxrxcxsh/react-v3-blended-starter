'use client';

import { useParams, useRouter } from 'next/navigation';
import { useQuery } from '@tanstack/react-query';
import { useEffect, useState } from 'react';

import css from './PostPreview.module.css';

import { User } from '@/types/user';

import { fetchPostById, fetchUserById } from '@/lib/api';
import Modal from '@/components/Modal/Modal';

export default function PostPreviewClient() {
  const [user, setUser] = useState<User | null>(null);
  const router = useRouter();

  const { id } = useParams<{ id: string }>();
  const parsedId = Number(id);
  const {
    data: post,
    isError,
    isLoading,
  } = useQuery({
    queryKey: ['post', parsedId],
    queryFn: () => fetchPostById(parsedId),
    refetchOnMount: false,
  });

  const handleClickBack = () => {
    router.back();
  };

  useEffect(() => {
    const fn = async () => {
      if (!post) return;
      const fetchedUser = await fetchUserById(post.userId);
      setUser(fetchedUser);
    };
    fn();
  }, [post]);
  if (isLoading) {
    return <p>Loading... please wait</p>;
  }
  if (isError) {
    return <p>Smth went wrong. Try again</p>;
  }
  return (
    <>
      <Modal onClose={handleClickBack}>
        {post && (
          <section className={css.main}>
            <div className={css.container}>
              <div className={css.item}>
                <button className={css.backBtn} onClick={handleClickBack}>
                  ←Back
                </button>

                <div className={css.post}>
                  <div className={css.wrapper}>
                    <div className={css.header}>
                      <h2>{post.title}</h2>
                    </div>

                    <p className={css.content}>{post.body}</p>
                  </div>
                  {user && <p className={css.user}>Author: {user.name}</p>}
                </div>
              </div>
            </div>
          </section>
        )}
      </Modal>
    </>
  );
}
