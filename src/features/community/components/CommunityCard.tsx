"use client";

import { Heart } from "lucide-react";
import { CommunityPost } from "../types";

interface Props {
  post: CommunityPost;
}

export default function CommunityCard({
  post,
}: Props) {
  return (
    <div className="rounded-2xl border bg-white p-6 shadow-sm">
      <div className="flex items-center justify-between">

        <div>
          <h3 className="font-bold">
            {post.author}
          </h3>

          <p className="text-xs text-slate-400">
            {post.createdAt}
          </p>
        </div>

        <span className="rounded-full bg-pink-100 px-3 py-1 text-sm">
          {post.category}
        </span>

      </div>

      <p className="mt-4">
        {post.content}
      </p>

      <button className="mt-4 flex items-center gap-2 text-pink-600">
        <Heart size={18} />
        {post.likes}
      </button>

    </div>
  );
}