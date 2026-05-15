"use client";

import { useState } from "react";
import { useMemo } from "react";
import { Flag, Heart, Reply, Trash2 } from "lucide-react";
import { ui } from "@/data/i18n";
import { useNewsStore } from "@/store/news-store";
import { Button } from "@/components/ui/button";

export function Comments({ articleId }: { articleId: string }) {
  const locale = useNewsStore((state) => state.locale);
  const allComments = useNewsStore((state) => state.comments);
  const comments = useMemo(
    () => allComments.filter((comment) => comment.articleId === articleId && !comment.hidden && comment.approved !== false),
    [allComments, articleId]
  );
  const addComment = useNewsStore((state) => state.addComment);
  const deleteComment = useNewsStore((state) => state.deleteComment);
  const likeComment = useNewsStore((state) => state.likeComment);
  const reportComment = useNewsStore((state) => state.reportComment);
  const likedComments = useNewsStore((state) => state.likedComments);
  const [name, setName] = useState("");
  const [text, setText] = useState("");
  const [replyTo, setReplyTo] = useState<string | undefined>();
  const t = ui[locale];
  const roots = comments.filter((comment) => !comment.parentId);

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!text.trim()) return;
    addComment(articleId, text.trim(), name.trim() || "Reader", replyTo);
    setText("");
    setReplyTo(undefined);
  };

  return (
    <section className="mt-10" id="comments">
      <h2 className="text-2xl font-black">{t.comments}</h2>
      <form onSubmit={submit} className="glass mt-4 grid gap-3 rounded-lg p-3 sm:p-4">
        <input value={name} onChange={(event) => setName(event.target.value)} placeholder="Name" className="h-11 rounded-lg border border-red-200/70 bg-[var(--soft)] px-3 text-red-950 outline-none focus:border-[#E50914] dark:border-red-500/20 dark:bg-red-950/35 dark:text-red-50" />
        {replyTo && <div className="text-sm font-semibold text-[#E50914]">Replying to comment <button type="button" onClick={() => setReplyTo(undefined)} className="underline">cancel</button></div>}
        <textarea value={text} onChange={(event) => setText(event.target.value)} placeholder={t.addComment} className="min-h-28 rounded-lg border border-red-200/70 bg-[var(--soft)] p-3 text-red-950 outline-none focus:border-[#E50914] dark:border-red-500/20 dark:bg-red-950/35 dark:text-red-50" />
        <Button className="w-fit" type="submit">{t.addComment}</Button>
      </form>
      <div className="mt-5 grid gap-3">
        {roots.map((comment) => (
          <div key={comment.id} className="glass rounded-lg p-4">
            <CommentRow commentId={comment.id} liked={likedComments.includes(comment.id)} onLike={likeComment} onDelete={deleteComment} onReport={reportComment} onReply={setReplyTo} />
          <div className="ml-3 mt-3 grid gap-3 border-l border-[var(--border)] pl-3 sm:ml-8 sm:border-l-0 sm:pl-0">
              {comments.filter((reply) => reply.parentId === comment.id).map((reply) => (
                <div key={reply.id} className="rounded-lg border border-[var(--border)] p-3">
                  <CommentRow commentId={reply.id} liked={likedComments.includes(reply.id)} onLike={likeComment} onDelete={deleteComment} onReport={reportComment} onReply={setReplyTo} />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function CommentRow({ commentId, liked, onLike, onDelete, onReport, onReply }: {
  commentId: string;
  liked: boolean;
  onLike: (id: string) => void;
  onDelete: (id: string) => void;
  onReport: (id: string) => void;
  onReply: (id: string) => void;
}) {
  const locale = useNewsStore((state) => state.locale);
  const comment = useNewsStore((state) => state.comments.find((item) => item.id === commentId));
  const t = ui[locale];
  if (!comment) return null;

  return (
    <div className="flex gap-2 sm:gap-3">
      <div className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-[#E50914] text-sm font-black text-white sm:h-10 sm:w-10 sm:text-base">{comment.avatar}</div>
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <strong>{comment.userName}</strong>
          <time className="text-xs text-zinc-500">{new Date(comment.timestamp).toLocaleString()}</time>
          {comment.reported && <span className="rounded bg-yellow-100 px-2 py-1 text-xs font-bold text-yellow-800">reported</span>}
        </div>
        <p className="mt-1 text-sm leading-7">{comment.text}</p>
        <div className="mt-2 flex flex-wrap gap-2 text-xs font-semibold">
          <button onClick={() => onLike(comment.id)} className="inline-flex items-center gap-1"><Heart className={liked ? "h-4 w-4 fill-[#E50914] text-[#E50914]" : "h-4 w-4"} />{comment.likes}</button>
          <button onClick={() => onReply(comment.id)} className="inline-flex items-center gap-1"><Reply className="h-4 w-4" />{t.reply}</button>
          <button onClick={() => onReport(comment.id)} className="inline-flex items-center gap-1"><Flag className="h-4 w-4" />{t.report}</button>
          <button onClick={() => onDelete(comment.id)} className="inline-flex items-center gap-1 text-[#E50914]"><Trash2 className="h-4 w-4" />{t.delete}</button>
        </div>
      </div>
    </div>
  );
}
