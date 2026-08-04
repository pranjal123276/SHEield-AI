"use client";

import { useMemo, useState } from "react";
import { communityData } from "../data/communityData";

export function useCommunity() {

  const [search, setSearch] = useState("");

  const [posts, setPosts] =
    useState(communityData);

  function addPost(text: string) {
    setPosts((prev) => [
      {
        id: Date.now(),
        author: "You",
        category: "Safety Tip",
        content: text,
        likes: 0,
        createdAt: "Now",
      },
      ...prev,
    ]);
  }

  const filtered = useMemo(() => {

    return posts.filter((p) =>
      p.content
        .toLowerCase()
        .includes(search.toLowerCase())
    );

  }, [posts, search]);

  return {
    posts: filtered,
    search,
    setSearch,
    addPost,
  };

}