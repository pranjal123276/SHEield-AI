"use client";

import CommunityCard from "./CommunityCard";
import SearchBar from "./SearchBar";
import CreatePost from "./CreatePost";
import { useCommunity } from "../hooks/useCommunity";

export default function CommunityFeed() {
  const {
    posts,
    search,
    setSearch,
    addPost,
  } = useCommunity();

  return (
    <div className="space-y-6">

      <SearchBar
        value={search}
        onChange={setSearch}
      />

      <CreatePost onPost={addPost} />

      {posts.map((post) => (
        <CommunityCard
          key={post.id}
          post={post}
        />
      ))}

    </div>
  );
}