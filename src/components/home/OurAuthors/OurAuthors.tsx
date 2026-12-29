"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Section from "@/components/layout/Section/Section";
import Container from "@/components/layout/Container/Container";
import { getAllUsers } from "@/lib/api/users";
import { User } from "@/types/user";
import css from "./OurAuthors.module.css";

export default function OurAuthors() {
  const [authors, setAuthors] = useState<User[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const [visibleCount, setVisibleCount] = useState(3);

  useEffect(() => {
    const updateVisibleCount = () => {
      setVisibleCount(window.innerWidth >= 768 ? 4 : 3);
    };

    updateVisibleCount();

    window.addEventListener('resize', updateVisibleCount);

    return () => {
      window.removeEventListener('resize', updateVisibleCount);
    }
  }, []);

  useEffect(() => {
    const fetchAuthors = async () => {
      try {
        const data = await getAllUsers({ page: 1, perPage: 5 });
        const list = Array.isArray(data?.users) ? data.users : [];
        setAuthors(list.slice(0, 4));
      } catch (error) {
        console.error("Failed to fetch authors:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchAuthors();
  }, []);

  if (!isLoading && authors.length === 0) {
    return null;
  }

  return (
    <Section className={css.section_our_authors} id="authors">
      <Container className={css.container_our_authors}>
        <h2 className={css.title}>Наші Щоденці</h2>

        <ul className={css.list}>
          {authors.map((author) => (
            <li key={author._id} className={css.item}>
              <div className={css.avatarWrapper}>
                {author.avatarUrl ? (
                  <img
                    src={author.avatarUrl}
                    alt={author.name}
                    className={css.avatar}
                  />
                ) : (
                  <div className={css.avatarFallback} aria-hidden="true">
                    {author.name.charAt(0).toUpperCase()}
                  </div>
                )}
              </div>

              <h3 className={css.name}>{author.name}</h3>

              <Link href={`/authors/${author._id}`} className={css.profileBtn}>
                Переглянути профіль
              </Link>
            </li>
          ))}
        </ul>

        <div className={css.bottomAction}>
          <Link href="/authors" className={`button-primary ${css.allBtn}`}>
            Переглянути всіх
          </Link>
        </div>
      </Container>
    </Section>
  );
}
