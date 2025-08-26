"use client";

import { VerifiedBadge, LockedBadge } from "../components/Badges";
import { formatNumber } from "../lib/format";

export type TweetProps = {
  avatar?: string;
  fallbackInitial: string;
  name: string;
  handle: string;
  time: string;
  verified?: boolean;
  locked?: boolean;
  text: string;
  imageUrl?: string;
  replies?: number | string;
  retweets?: number | string;
  likes?: number | string;
  isCommentView?: boolean;
};

export function Tweet(props: TweetProps) {
  const {
    avatar,
    fallbackInitial,
    name,
    handle,
    time,
    verified,
    locked,
    text,
    imageUrl,
    replies,
    retweets,
    likes,
  } = props;

  return (
    <div className="tweet-preview">
      <div className="tweet-header">
        {avatar ? (
          <img src={avatar} className="tweet-avatar" alt="Avatar" />
        ) : (
          <div className="tweet-avatar">{fallbackInitial}</div>
        )}
        <div className="tweet-user-info">
          <span className="tweet-name">
            {name}
            {verified && <VerifiedBadge />}
            {locked && <LockedBadge />}
          </span>
          <span className="tweet-handle">@{handle}</span>
          <span className="tweet-time">{time}</span>
        </div>
      </div>
      <div className="tweet-content">{text}</div>
      {imageUrl && <img src={imageUrl} className="tweet-image" alt="Attached image" />}
      <div className="tweet-stats">
        <div className="tweet-stat">
          <svg viewBox="0 0 24 24" className="icon"><path d="M1.751 10c0-4.42 3.584-8.005 8.005-8.005h4.366c4.49 0 8.129 3.64 8.129 8.129 0 2.96-1.607 5.68-4.196 7.133l-8.054 4.524c-.252.142-.568.05-.706-.203-.138-.253-.05-.568.203-.706L18.005 18.5c2.042-1.146 3.246-3.297 3.246-5.5 0-3.584-2.916-6.5-6.5-6.5H10.5C7.462 6.5 5 8.962 5 12s2.462 5.5 5.5 5.5h2.129c.276 0 .5.224.5.5s-.224.5-.5.5H10.5C5.806 18.5 2 14.694 2 10z"/></svg>
          {replies != null && <span>{formatNumber(replies)}</span>}
        </div>
        <div className="tweet-stat">
          <svg viewBox="0 0 24 24" className="icon"><path d="M4.5 3.88l4.432 4.14-1.364 1.46L5.5 7.55V16c0 1.1.896 2 2 2H13v2H7.5c-2.209 0-4-1.791-4-4V7.55L1.432 9.48.068 8.02 4.5 3.88zM16.5 6H11V4h5.5c2.209 0 4 1.791 4 4v8.45l2.068-1.93 1.364 1.46-4.432 4.14-4.432-4.14 1.364-1.46 2.068 1.93V8c0-1.1-.896-2-2-2z"/></svg>
          {retweets != null && <span>{formatNumber(retweets)}</span>}
        </div>
        <div className="tweet-stat">
          <svg viewBox="0 0 24 24" className="icon"><path d="M16.697 5.5c-1.222-.06-2.679.51-3.89 2.16l-.805 1.09-.806-1.09C9.984 6.01 8.526 5.44 7.304 5.5c-1.243.07-2.349.78-2.91 1.91-.552 1.12-.633 2.78.479 4.82 1.074 1.97 3.257 4.27 7.129 6.61 3.87-2.34 6.052-4.64 7.126-6.61 1.111-2.04 1.03-3.7.477-4.82-.561-1.13-1.666-1.84-2.908-1.91zm4.187 7.69c-1.351 2.48-4.001 5.12-8.379 7.67l-.503.3-.504-.3c-4.379-2.55-7.029-5.19-8.382-7.67-1.36-2.5-1.41-4.86-.514-6.67.887-1.79 2.647-2.91 4.601-3.01 1.651-.09 3.368.56 4.798 2.01 1.429-1.45 3.146-2.1 4.796-2.01 1.954.1 3.714 1.22 4.601 3.01.896 1.81.846 4.17-.514 6.67z"/></svg>
          {likes != null && <span>{formatNumber(likes)}</span>}
        </div>
        <div className="tweet-stat">
          <svg viewBox="0 0 24 24" className="icon"><path d="M12 2.59l5.7 5.7-1.41 1.42L13 6.41V16h-2V6.41l-3.3 3.3-1.41-1.42L12 2.59zM21 15l-.02 3.51c0 1.38-1.12 2.49-2.5 2.49H5.5C4.11 21 3 19.88 3 18.5V15h2v3.5c0 .28.22.5.5.5h12.98c.28 0 .5-.22.5-.5L19 15h2z"/></svg>
        </div>
      </div>
    </div>
  );
}


