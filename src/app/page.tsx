"use client";

import { useMemo, useRef, useState } from "react";

type Tab = "tweet" | "comment";
type CommentData = {
  avatar: string;
  name: string;
  handle: string;
  text: string;
  time: string;
  likes: number;
  image: string;
  locked: boolean;
};

export default function Home() {
  const [currentTab, setCurrentTab] = useState<Tab>("tweet");

  // Tweet state
  const [tweetAvatar, setTweetAvatar] = useState<string>("");
  const [tweetName, setTweetName] = useState<string>("John Doe");
  const [tweetHandle, setTweetHandle] = useState<string>("johndoe");
  const [tweetText, setTweetText] = useState<string>(
    "Just had the most amazing coffee! ☕️ Sometimes it's the little things that make your day perfect. What's making you smile today? #MondayMotivation"
  );
  const [tweetTime, setTweetTime] = useState<string>("2h");
  const [tweetVerified, setTweetVerified] = useState<boolean>(false);
  const [tweetLocked, setTweetLocked] = useState<boolean>(false);
  const [tweetReplies, setTweetReplies] = useState<number>(12);
  const [tweetRetweets, setTweetRetweets] = useState<number>(3);
  const [tweetLikes, setTweetLikes] = useState<number>(47);
  const [tweetImage, setTweetImage] = useState<string>("");

  // Comment state
  const [commentAvatar, setCommentAvatar] = useState<string>("");
  const [commentName, setCommentName] = useState<string>("Sarah Smith");
  const [commentHandle, setCommentHandle] = useState<string>("sarahsmith");
  const [commentText, setCommentText] = useState<string>(
    "Totally agree! That little coffee shop on 5th street has the best brew in town. Their barista is an artist! 🎨☕️"
  );
  const [commentTime, setCommentTime] = useState<string>("1h");
  const [commentLikes, setCommentLikes] = useState<number>(8);
  const [commentImage, setCommentImage] = useState<string>("");
  const [commentLocked, setCommentLocked] = useState<boolean>(false);
  const [comments, setComments] = useState<CommentData[]>([]);

  const tweetPreviewRef = useRef<HTMLDivElement>(null);
  const commentPreviewRef = useRef<HTMLDivElement>(null);

  const sampleTweets = useMemo(
    () => [
      "Just finished reading an incredible book! 📚 Can't believe how it ended. Anyone else read 'The Midnight Library'? No spoilers please! #BookLovers",
      "Sunday morning vibes: pancakes, coffee, and absolutely no plans. Sometimes the best days are the unplanned ones. ☀️ #SundayMood",
      "Unpopular opinion: Pineapple on pizza is actually delicious. Fight me. 🍕🍍 (But like, nicely please) #PineapplePizzaDebate",
      "Just witnessed a stranger help an elderly person with their groceries. Faith in humanity restored! ❤️ Small acts of kindness matter so much.",
      "Working from home day 847: I just said 'good morning' to my houseplant. It didn't respond. Rude. 🌱 #WorkFromHome #PlantParent",
    ],
    []
  );

  const sampleComments = useMemo(
    () => [
      "This is exactly what I needed to read today! Thank you for sharing this perspective. 💙",
      "I couldn't agree more! Been thinking about this exact thing lately. Great minds think alike! 🧠✨",
      "Okay but hear me out... what if we tried the complete opposite approach? 🤔 Just a thought!",
      "This reminds me of something my grandmother used to say. She was so wise about these things. Miss her every day. 💕",
      "FINALLY someone said it! I've been thinking this forever but didn't know how to put it into words. Thank you! 🙌",
    ],
    []
  );

  const sampleNames = useMemo(
    () => [
      "Alex Johnson",
      "Maria Garcia",
      "David Chen",
      "Sarah Williams",
      "Mike Thompson",
      "Luna Rodriguez",
      "Jordan Kim",
      "Taylor Brown",
    ],
    []
  );
  const sampleUsernames = useMemo(
    () => [
      "alexj_2024",
      "maria_creates",
      "davidc_dev",
      "sarahw_writes",
      "mikethomps",
      "luna_dreamer",
      "jordankim",
      "taylor_b",
    ],
    []
  );

  function formatNumber(value: number | string): string {
    const n = typeof value === "string" ? parseInt(value, 10) : value;
    if (!Number.isFinite(n)) return "0";
    if (n >= 1_000_000) return (n / 1_000_000).toFixed(1) + "M";
    if (n >= 1_000) return (n / 1_000).toFixed(1) + "K";
    return String(n);
  }

  function handleImageUpload(
    e: React.ChangeEvent<HTMLInputElement>,
    type: "tweet" | "comment"
  ) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const url = String(reader.result || "");
      if (type === "tweet") setTweetImage(url);
      else setCommentImage(url);
    };
    reader.readAsDataURL(file);
  }

  function handleAvatarUpload(
    e: React.ChangeEvent<HTMLInputElement>,
    type: "tweet" | "comment"
  ) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const url = String(reader.result || "");
      if (type === "tweet") setTweetAvatar(url);
      else setCommentAvatar(url);
    };
    reader.readAsDataURL(file);
  }

  function setProfilePicture(type: "tweet" | "comment", src: string) {
    if (type === "tweet") setTweetAvatar(src);
    else setCommentAvatar(src);
  }

  function randomizeContent() {
    const randomName = sampleNames[Math.floor(Math.random() * sampleNames.length)];
    const randomUsername =
      sampleUsernames[Math.floor(Math.random() * sampleUsernames.length)];

    if (currentTab === "tweet") {
      const randomTweet = sampleTweets[Math.floor(Math.random() * sampleTweets.length)];
      setTweetName(randomName);
      setTweetHandle(randomUsername);
      setTweetText(randomTweet);
      setTweetReplies(Math.floor(Math.random() * 100));
      setTweetRetweets(Math.floor(Math.random() * 50));
      setTweetLikes(Math.floor(Math.random() * 200));
    } else {
      const randomComment =
        sampleComments[Math.floor(Math.random() * sampleComments.length)];
      setCommentName(randomName);
      setCommentHandle(randomUsername);
      setCommentText(randomComment);
      setCommentLikes(Math.floor(Math.random() * 50));
    }
  }

  function addCommentToThread() {
    const newComment: CommentData = {
      avatar: commentAvatar,
      name: commentName,
      handle: commentHandle,
      text: commentText,
      time: commentTime,
      likes: commentLikes,
      image: commentImage,
      locked: commentLocked,
    };
    setComments((prev) => [...prev, newComment]);
  }

  function clearThread() {
    setComments([]);
  }

  async function downloadImage() {
    const element =
      currentTab === "tweet" ? tweetPreviewRef.current : commentPreviewRef.current;
    if (!element) return;
    const html2canvas = (await import("html2canvas")).default;
    const canvas = await html2canvas(element, {
      backgroundColor: "#ffffff",
      scale: 2,
      useCORS: true,
    });
    const link = document.createElement("a");
    link.download = `fake-${currentTab}-${Date.now()}.png`;
    link.href = canvas.toDataURL();
    link.click();
  }

  function VerifiedBadge() {
    return (
      <svg
        viewBox="0 0 24 24"
        style={{ width: 18, height: 18, fill: "#1d9bf0", display: "inline", verticalAlign: "middle", marginLeft: 2 }}
      >
        <path d="M22.25 12c0-1.43-.88-2.67-2.19-3.34.46-1.39.2-2.9-.81-3.91s-2.52-1.27-3.91-.81c-.66-1.31-1.91-2.19-3.34-2.19s-2.67.88-3.33 2.19c-1.4-.46-2.91-.2-3.92.81s-1.26 2.52-.8 3.91c-1.31.67-2.2 1.91-2.2 3.34s.89 2.67 2.2 3.34c-.46 1.39-.21 2.9.8 3.91s2.52 1.26 3.91.81c.67 1.31 1.91 2.19 3.34 2.19s2.68-.88 3.34-2.19c1.39.45 2.9.2 3.91-.81s1.27-2.52.81-3.91c1.31-.67 2.19-1.91 2.19-3.34zm-11.71 4.2L6.8 12.46l1.41-1.42 2.26 2.26 4.8-5.23 1.47 1.36-6.2 6.77z" />
      </svg>
    );
  }

  function LockedBadge() {
    return (
      <svg
        viewBox="0 0 24 24"
        style={{ width: 16, height: 16, fill: "currentColor", display: "inline", verticalAlign: "middle", marginLeft: 2 }}
        aria-label="Protected account"
      >
        <path d="M12 2a5 5 0 015 5v3h1.5A1.5 1.5 0 0120 11.5v8A1.5 1.5 0 0118.5 21h-13A1.5 1.5 0 014 19.5v-8A1.5 1.5 0 015.5 10H7V7a5 5 0 015-5zm3 8V7a3 3 0 10-6 0v3h6z"/>
      </svg>
    );
  }

  return (
    <div className="page-wrap">
      <div className="container">
        <div className="header">
          <h1> Tweet & Comment Generator</h1>
        </div>

        <div className="main-content">
          <div className="editor-panel">
            <h2 className="section-title">Editor</h2>

            <div className="tabs">
              <button
                className={`tab ${currentTab === "tweet" ? "active" : ""}`}
                onClick={() => setCurrentTab("tweet")}
              >
                Tweet
              </button>
              <button
                className={`tab ${currentTab === "comment" ? "active" : ""}`}
                onClick={() => setCurrentTab("comment")}
              >
                Comment
              </button>
            </div>

            {currentTab === "tweet" ? (
              <div id="tweet-editor">
                <div className="form-group">
                  <label>Profile Picture URL (optional)</label>
                  <input
                    type="url"
                    value={tweetAvatar}
                    onChange={(e) => setTweetAvatar(e.target.value)}
                    placeholder="https://example.com/avatar.jpg"
                  />
                  <small style={{ color: "#657786", fontSize: 12, marginTop: 4, display: "block" }}>
                    Or upload a local avatar:
                  </small>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleAvatarUpload(e, "tweet")}
                    style={{ marginTop: 8 }}
                  />
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Display Name</label>
                    <input
                      type="text"
                      value={tweetName}
                      onChange={(e) => setTweetName(e.target.value)}
                    />
                  </div>
                  <div className="form-group">
                    <label>Username</label>
                    <input
                      type="text"
                      value={tweetHandle}
                      onChange={(e) => setTweetHandle(e.target.value)}
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label>Tweet Content</label>
                  <textarea
                    value={tweetText}
                    onChange={(e) => setTweetText(e.target.value)}
                    placeholder="What's happening?"
                  />
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Time</label>
                    <input
                      type="text"
                      value={tweetTime}
                      onChange={(e) => setTweetTime(e.target.value)}
                    />
                  </div>
                  <div className="form-group">
                    <label>Verified</label>
                    <select
                      value={tweetVerified ? "true" : "false"}
                      onChange={(e) => setTweetVerified(e.target.value === "true")}
                    >
                      <option value="false">No</option>
                      <option value="true">Yes</option>
                    </select>
        </div>
                  <div className="form-group">
                    <label>Locked</label>
                    <select
                      value={tweetLocked ? "true" : "false"}
                      onChange={(e) => setTweetLocked(e.target.value === "true")}
                    >
                      <option value="false">No</option>
                      <option value="true">Yes</option>
                    </select>
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Replies</label>
                    <input
                      type="number"
                      min={0}
                      value={tweetReplies}
                      onChange={(e) => setTweetReplies(Number(e.target.value))}
                    />
                  </div>
                  <div className="form-group">
                    <label>Retweets</label>
                    <input
                      type="number"
                      min={0}
                      value={tweetRetweets}
                      onChange={(e) => setTweetRetweets(Number(e.target.value))}
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label>Likes</label>
                  <input
                    type="number"
                    min={0}
                    value={tweetLikes}
                    onChange={(e) => setTweetLikes(Number(e.target.value))}
                  />
                </div>

                <div className="form-group">
                  <label>Attached Image (optional)</label>
                  <input
                    type="url"
                    value={tweetImage}
                    onChange={(e) => setTweetImage(e.target.value)}
                    placeholder="https://example.com/image.jpg"
                  />
                  <small style={{ color: "#657786", fontSize: 12, marginTop: 4, display: "block" }}>
                    Or upload a local file:
                  </small>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleImageUpload(e, "tweet")}
                    style={{ marginTop: 8 }}
                  />
                </div>
              </div>
            ) : (
              <div id="comment-editor">
                <div className="form-group">
                  <label>Profile Picture URL (optional)</label>
                  <input
                    type="url"
                    value={commentAvatar}
                    onChange={(e) => setCommentAvatar(e.target.value)}
                    placeholder="https://example.com/avatar.jpg"
                  />
                  <small style={{ color: "#657786", fontSize: 12, marginTop: 4, display: "block" }}>
                    Or upload a local avatar:
                  </small>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleAvatarUpload(e, "comment")}
                    style={{ marginTop: 8 }}
                  />
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Display Name</label>
                    <input
                      type="text"
                      value={commentName}
                      onChange={(e) => setCommentName(e.target.value)}
                    />
                  </div>
                  <div className="form-group">
                    <label>Username</label>
                    <input
                      type="text"
                      value={commentHandle}
                      onChange={(e) => setCommentHandle(e.target.value)}
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label>Comment Content</label>
                  <textarea
                    value={commentText}
                    onChange={(e) => setCommentText(e.target.value)}
                    placeholder="Write a reply..."
                  />
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Time</label>
                    <input
                      type="text"
                      value={commentTime}
                      onChange={(e) => setCommentTime(e.target.value)}
                    />
                  </div>
                  <div className="form-group">
                    <label>Likes</label>
                    <input
                      type="number"
                      min={0}
                      value={commentLikes}
                      onChange={(e) => setCommentLikes(Number(e.target.value))}
                    />
                  </div>
        </div>

                <div className="form-group">
                  <label>Attached Image (optional)</label>
                  <input
                    type="url"
                    value={commentImage}
                    onChange={(e) => setCommentImage(e.target.value)}
                    placeholder="https://example.com/image.jpg"
                  />
                  <small style={{ color: "#657786", fontSize: 12, marginTop: 4, display: "block" }}>
                    Or upload a local file:
                  </small>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleImageUpload(e, "comment")}
                    style={{ marginTop: 8 }}
                  />
                </div>
              </div>
            )}

            {/* Randomize button removed as requested */}
            {currentTab === "comment" && (
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginTop: 12 }}>
                <button className="generate-btn" onClick={addCommentToThread}>
                  add reply to post
                </button>
                <button className="export-btn" onClick={clearThread}>
                  clear replies
                </button>
              </div>
            )}
          </div>

          <div className="preview-panel">
            <h2 className="section-title">Preview</h2>

            <div
              id="tweet-preview"
              ref={tweetPreviewRef}
              className={currentTab !== "tweet" ? "hidden" : ""}
            >
              <div className="tweet-preview" id="main-tweet">
                <div className="tweet-header">
                  {tweetAvatar ? (
                    <img src={tweetAvatar} className="tweet-avatar" alt="Avatar" />
                  ) : (
                    <div className="tweet-avatar">{tweetName.charAt(0).toUpperCase()}</div>
                  )}
                  <div className="tweet-user-info">
                    <span className="tweet-name">
                      {tweetName}
                      {tweetVerified && <VerifiedBadge />}
                      {tweetLocked && <LockedBadge />}
                    </span>
                    <span className="tweet-handle">@{tweetHandle}</span>
                    <span className="tweet-time">{tweetTime}</span>
                  </div>
                </div>
                <div className="tweet-content">{tweetText}</div>
                {tweetImage && (
                  <img src={tweetImage} className="tweet-image" alt="Attached image" />
                )}
                <div className="tweet-stats">
                  <div className="tweet-stat">
                    <svg viewBox="0 0 24 24" className="icon"><path d="M1.751 10c0-4.42 3.584-8.005 8.005-8.005h4.366c4.49 0 8.129 3.64 8.129 8.129 0 2.96-1.607 5.68-4.196 7.133l-8.054 4.524c-.252.142-.568.05-.706-.203-.138-.253-.05-.568.203-.706L18.005 18.5c2.042-1.146 3.246-3.297 3.246-5.5 0-3.584-2.916-6.5-6.5-6.5H10.5C7.462 6.5 5 8.962 5 12s2.462 5.5 5.5 5.5h2.129c.276 0 .5.224.5.5s-.224.5-.5.5H10.5C5.806 18.5 2 14.694 2 10z"/></svg>
                    <span>{formatNumber(tweetReplies)}</span>
                  </div>
                  <div className="tweet-stat">
                    <svg viewBox="0 0 24 24" className="icon"><path d="M4.5 3.88l4.432 4.14-1.364 1.46L5.5 7.55V16c0 1.1.896 2 2 2H13v2H7.5c-2.209 0-4-1.791-4-4V7.55L1.432 9.48.068 8.02 4.5 3.88zM16.5 6H11V4h5.5c2.209 0 4 1.791 4 4v8.45l2.068-1.93 1.364 1.46-4.432 4.14-4.432-4.14 1.364-1.46 2.068 1.93V8c0-1.1-.896-2-2-2z"/></svg>
                    <span>{formatNumber(tweetRetweets)}</span>
                  </div>
                  <div className="tweet-stat">
                    <svg viewBox="0 0 24 24" className="icon"><path d="M16.697 5.5c-1.222-.06-2.679.51-3.89 2.16l-.805 1.09-.806-1.09C9.984 6.01 8.526 5.44 7.304 5.5c-1.243.07-2.349.78-2.91 1.91-.552 1.12-.633 2.78.479 4.82 1.074 1.97 3.257 4.27 7.129 6.61 3.87-2.34 6.052-4.64 7.126-6.61 1.111-2.04 1.03-3.7.477-4.82-.561-1.13-1.666-1.84-2.908-1.91zm4.187 7.69c-1.351 2.48-4.001 5.12-8.379 7.67l-.503.3-.504-.3c-4.379-2.55-7.029-5.19-8.382-7.67-1.36-2.5-1.41-4.86-.514-6.67.887-1.79 2.647-2.91 4.601-3.01 1.651-.09 3.368.56 4.798 2.01 1.429-1.45 3.146-2.1 4.796-2.01 1.954.1 3.714 1.22 4.601 3.01.896 1.81.846 4.17-.514 6.67z"/></svg>
                    <span>{formatNumber(tweetLikes)}</span>
                  </div>
                  <div className="tweet-stat">
                    <svg viewBox="0 0 24 24" className="icon"><path d="M12 2.59l5.7 5.7-1.41 1.42L13 6.41V16h-2V6.41l-3.3 3.3-1.41-1.42L12 2.59zM21 15l-.02 3.51c0 1.38-1.12 2.49-2.5 2.49H5.5C4.11 21 3 19.88 3 18.5V15h2v3.5c0 .28.22.5.5.5h12.98c.28 0 .5-.22.5-.5L19 15h2z"/></svg>
                  </div>
                </div>
              </div>
            </div>

            <div
              id="comment-preview"
              ref={commentPreviewRef}
              className={currentTab !== "comment" ? "hidden" : ""}
            >
              <div className="tweet-preview" id="parent-tweet">
                <div className="tweet-header">
                  {tweetAvatar ? (
                    <img src={tweetAvatar} className="tweet-avatar" alt="Avatar" />
                  ) : (
                    <div className="tweet-avatar">{tweetName.charAt(0).toUpperCase()}</div>
                  )}
                  <div className="tweet-user-info">
                    <span className="tweet-name">
                      {tweetName}
                      {tweetVerified && <VerifiedBadge />}
                      {tweetLocked && <LockedBadge />}
                    </span>
                    <span className="tweet-handle">@{tweetHandle}</span>
                    <span className="tweet-time">{tweetTime}</span>
                  </div>
                </div>
                <div className="tweet-content">{tweetText}</div>
                {tweetImage && (
                  <img src={tweetImage} className="tweet-image" alt="Attached image" />
                )}
                <div className="tweet-stats">
                  <div className="tweet-stat">
                    <svg viewBox="0 0 24 24" className="icon"><path d="M1.751 10c0-4.42 3.584-8.005 8.005-8.005h4.366c4.49 0 8.129 3.64 8.129 8.129 0 2.96-1.607 5.68-4.196 7.133l-8.054 4.524c-.252.142-.568.05-.706-.203-.138-.253-.05-.568.203-.706L18.005 18.5c2.042-1.146 3.246-3.297 3.246-5.5 0-3.584-2.916-6.5-6.5-6.5H10.5C7.462 6.5 5 8.962 5 12s2.462 5.5 5.5 5.5h2.129c.276 0 .5.224.5.5s-.224.5-.5.5H10.5C5.806 18.5 2 14.694 2 10z"/></svg>
                    <span>{formatNumber(tweetReplies)}</span>
                  </div>
                  <div className="tweet-stat">
                    <svg viewBox="0 0 24 24" className="icon"><path d="M4.5 3.88l4.432 4.14-1.364 1.46L5.5 7.55V16c0 1.1.896 2 2 2H13v2H7.5c-2.209 0-4-1.791-4-4V7.55L1.432 9.48.068 8.02 4.5 3.88zM16.5 6H11V4h5.5c2.209 0 4 1.791 4 4v8.45l2.068-1.93 1.364 1.46-4.432 4.14-4.432-4.14 1.364-1.46 2.068 1.93V8c0-1.1-.896-2-2-2z"/></svg>
                    <span>{formatNumber(tweetRetweets)}</span>
                  </div>
                  <div className="tweet-stat">
                    <svg viewBox="0 0 24 24" className="icon"><path d="M16.697 5.5c-1.222-.06-2.679.51-3.89 2.16l-.805 1.09-.806-1.09C9.984 6.01 8.526 5.44 7.304 5.5c-1.243.07-2.349.78-2.91 1.91-.552 1.12-.633 2.78.479 4.82 1.074 1.97 3.257 4.27 7.129 6.61 3.87-2.34 6.052-4.64 7.126-6.61 1.111-2.04 1.03-3.7.477-4.82-.561-1.13-1.666-1.84-2.908-1.91zm4.187 7.69c-1.351 2.48-4.001 5.12-8.379 7.67l-.503.3-.504-.3c-4.379-2.55-7.029-5.19-8.382-7.67-1.36-2.5-1.41-4.86-.514-6.67.887-1.79 2.647-2.91 4.601-3.01 1.651-.09 3.368.56 4.798 2.01 1.429-1.45 3.146-2.1 4.796-2.01 1.954.1 3.714 1.22 4.601 3.01.896 1.81.846 4.17-.514 6.67z"/></svg>
                    <span>{formatNumber(tweetLikes)}</span>
                  </div>
                  <div className="tweet-stat">
                    <svg viewBox="0 0 24 24" className="icon"><path d="M12 2.59l5.7 5.7-1.41 1.42L13 6.41V16h-2V6.41l-3.3 3.3-1.41-1.42L12 2.59zM21 15l-.02 3.51c0 1.38-1.12 2.49-2.5 2.49H5.5C4.11 21 3 19.88 3 18.5V15h2v3.5c0 .28.22.5.5.5h12.98c.28 0 .5-.22.5-.5L19 15h2z"/></svg>
                  </div>
                </div>
              </div>

              <div className="comment-preview" id="main-comment">
                <div className="comment-header">
                  {commentAvatar ? (
                    <img src={commentAvatar} className="comment-avatar" alt="Avatar" />
                  ) : (
                    <div className="comment-avatar">{commentName.charAt(0).toUpperCase()}</div>
                  )}
                  <div className="tweet-user-info">
                    <span className="tweet-name">{commentName}</span>
                    {commentLocked && <LockedBadge />}
                    <span className="tweet-handle">@{commentHandle}</span>
                    <span className="tweet-time">{commentTime}</span>
                  </div>
                </div>
                <div className="comment-content">{commentText}</div>
                {commentImage && (
                  <img src={commentImage} className="comment-image" alt="Attached image" />
                )}
                <div className="comment-stats">
                  <div className="comment-stat">
                    <svg viewBox="0 0 24 24" className="icon"><path d="M1.751 10c0-4.42 3.584-8.005 8.005-8.005h4.366c4.49 0 8.129 3.64 8.129 8.129 0 2.96-1.607 5.68-4.196 7.133l-8.054 4.524c-.252.142-.568.05-.706-.203-.138-.253-.05-.568.203-.706L18.005 18.5c2.042-1.146 3.246-3.297 3.246-5.5 0-3.584-2.916-6.5-6.5-6.5H10.5C7.462 6.5 5 8.962 5 12s2.462 5.5 5.5 5.5h2.129c.276 0 .5.224.5.5s-.224.5-.5.5H10.5C5.806 18.5 2 14.694 2 10z"/></svg>
                  </div>
                  <div className="comment-stat">
                    <svg viewBox="0 0 24 24" className="icon"><path d="M4.5 3.88l4.432 4.14-1.364 1.46L5.5 7.55V16c0 1.1.896 2 2 2H13v2H7.5c-2.209 0-4-1.791-4-4V7.55L1.432 9.48.068 8.02 4.5 3.88zM16.5 6H11V4h5.5c2.209 0 4 1.791 4 4v8.45l2.068-1.93 1.364 1.46-4.432 4.14-4.432-4.14 1.364-1.46 2.068 1.93V8c0-1.1-.896-2-2-2z"/></svg>
                  </div>
                  <div className="comment-stat">
                    <svg viewBox="0 0 24 24" className="icon"><path d="M16.697 5.5c-1.222-.06-2.679.51-3.89 2.16l-.805 1.09-.806-1.09C9.984 6.01 8.526 5.44 7.304 5.5c-1.243.07-2.349.78-2.91 1.91-.552 1.12-.633 2.78.479 4.82 1.074 1.97 3.257 4.27 7.129 6.61 3.87-2.34 6.052-4.64 7.126-6.61 1.111-2.04 1.03-3.7.477-4.82-.561-1.13-1.666-1.84-2.908-1.91zm4.187 7.69c-1.351 2.48-4.001 5.12-8.379 7.67l-.503.3-.504-.3c-4.379-2.55-7.029-5.19-8.382-7.67-1.36-2.5-1.41-4.86-.514-6.67.887-1.79 2.647-2.91 4.601-3.01 1.651-.09 3.368.56 4.798 2.01 1.429-1.45 3.146-2.1 4.796-2.01 1.954.1 3.714 1.22 4.601 3.01.896 1.81.846 4.17-.514 6.67z"/></svg>
                    <span>{formatNumber(commentLikes)}</span>
                  </div>
                  <div className="comment-stat">
                    <svg viewBox="0 0 24 24" className="icon"><path d="M12 2.59l5.7 5.7-1.41 1.42L13 6.41V16h-2V6.41l-3.3 3.3-1.41-1.42L12 2.59zM21 15l-.02 3.51c0 1.38-1.12 2.49-2.5 2.49H5.5C4.11 21 3 19.88 3 18.5V15h2v3.5c0 .28.22.5.5.5h12.98c.28 0 .5-.22.5-.5L19 15h2z"/></svg>
                  </div>
                </div>
              </div>

              {comments.map((c, idx) => (
                <div className="comment-preview" key={idx}>
                  <div className="comment-header">
                    {c.avatar ? (
                      <img src={c.avatar} className="comment-avatar" alt="Avatar" />
                    ) : (
                      <div className="comment-avatar">{c.name.charAt(0).toUpperCase()}</div>
                    )}
                    <div className="tweet-user-info">
                      <span className="tweet-name">{c.name}</span>
                      {c.locked && <LockedBadge />}
                      <span className="tweet-handle">@{c.handle}</span>
                      <span className="tweet-time">{c.time}</span>
                    </div>
                  </div>
                  <div className="comment-content">{c.text}</div>
                  {c.image && (
                    <img src={c.image} className="comment-image" alt="Attached image" />
                  )}
                  <div className="comment-stats">
                    <div className="comment-stat">
                      <svg viewBox="0 0 24 24" className="icon"><path d="M1.751 10c0-4.42 3.584-8.005 8.005-8.005h4.366c4.49 0 8.129 3.64 8.129 8.129 0 2.96-1.607 5.68-4.196 7.133l-8.054 4.524c-.252.142-.568.05-.706-.203-.138-.253-.05-.568.203-.706L18.005 18.5c2.042-1.146 3.246-3.297 3.246-5.5 0-3.584-2.916-6.5-6.5-6.5H10.5C7.462 6.5 5 8.962 5 12s2.462 5.5 5.5 5.5h2.129c.276 0 .5.224.5.5s-.224.5-.5.5H10.5C5.806 18.5 2 14.694 2 10z"/></svg>
                    </div>
                    <div className="comment-stat">
                      <svg viewBox="0 0 24 24" className="icon"><path d="M4.5 3.88l4.432 4.14-1.364 1.46L5.5 7.55V16c0 1.1.896 2 2 2H13v2H7.5c-2.209 0-4-1.791-4-4V7.55L1.432 9.48.068 8.02 4.5 3.88zM16.5 6H11V4h5.5c2.209 0 4 1.791 4 4v8.45l2.068-1.93 1.364 1.46-4.432 4.14-4.432-4.14 1.364-1.46 2.068 1.93V8c0-1.1-.896-2-2-2z"/></svg>
                    </div>
                    <div className="comment-stat">
                      <svg viewBox="0 0 24 24" className="icon"><path d="M16.697 5.5c-1.222-.06-2.679.51-3.89 2.16l-.805 1.09-.806-1.09C9.984 6.01 8.526 5.44 7.304 5.5c-1.243.07-2.349.78-2.91 1.91-.552 1.12-.633 2.78.479 4.82 1.074 1.97 3.257 4.27 7.129 6.61 3.87-2.34 6.052-4.64 7.126-6.61 1.111-2.04 1.03-3.7.477-4.82-.561-1.13-1.666-1.84-2.908-1.91zm4.187 7.69c-1.351 2.48-4.001 5.12-8.379 7.67l-.503.3-.504-.3c-4.379-2.55-7.029-5.19-8.382-7.67-1.36-2.5-1.41-4.86-.514-6.67.887-1.79 2.647-2.91 4.601-3.01 1.651-.09 3.368.56 4.798 2.01 1.429-1.45 3.146-2.1 4.796-2.01 1.954.1 3.714 1.22 4.601 3.01.896 1.81.846 4.17-.514 6.67z"/></svg>
                      <span>{formatNumber(c.likes)}</span>
                    </div>
                    <div className="comment-stat">
                      <svg viewBox="0 0 24 24" className="icon"><path d="M12 2.59l5.7 5.7-1.41 1.42L13 6.41V16h-2V6.41l-3.3 3.3-1.41-1.42L12 2.59zM21 15l-.02 3.51c0 1.38-1.12 2.49-2.5 2.49H5.5C4.11 21 3 19.88 3 18.5V15h2v3.5c0 .28.22.5.5.5h12.98c.28 0 .5-.22.5-.5L19 15h2z"/></svg>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <button className="export-btn" onClick={downloadImage}>
              download as image
            </button>
          </div>
        </div>
      </div>

      {/* Global styles to mirror the provided HTML */}
      <style jsx global>{`
        * { margin: 0; padding: 0; box-sizing: border-box; }
        .page-wrap { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); min-height: 100vh; padding: 20px; }
        .container { max-width: 1200px; margin: 0 auto; background: white; border-radius: 20px; box-shadow: 0 20px 40px rgba(0,0,0,0.1); overflow: hidden; }
        .header { background: linear-gradient(135deg, #1da1f2, #1991db); color: white; padding: 30px; text-align: center; }
        .header h1 { font-size: 2.5rem; margin-bottom: 10px; font-weight: 800; }
        .header p { font-size: 1.1rem; opacity: 0.9; }
        .main-content { display: grid; grid-template-columns: 1fr 1fr; gap: 0; }
        .editor-panel { padding: 40px; background: #f8fafc; border-right: 1px solid #e2e8f0; }
        .preview-panel { padding: 40px; background: white; }
        .section-title { font-size: 1.3rem; font-weight: 700; margin-bottom: 20px; color: #1e293b; display: flex; align-items: center; gap: 10px; }
        .tabs { display: flex; margin-bottom: 30px; background: #e2e8f0; border-radius: 12px; padding: 4px; }
        .tab { flex: 1; padding: 12px 20px; border: none; background: transparent; cursor: pointer; border-radius: 8px; font-weight: 600; transition: all 0.3s ease; }
        .tab.active { background: white; color: #1da1f2; box-shadow: 0 2px 4px rgba(0,0,0,0.1); }
        .form-group { margin-bottom: 20px; }
        .form-group label { display: block; margin-bottom: 8px; font-weight: 600; color: #374151; }
        .form-group input, .form-group textarea, .form-group select { width: 100%; padding: 12px 16px; border: 2px solid #e5e7eb; border-radius: 10px; font-size: 14px; transition: border-color 0.3s ease; }
        .form-group input:focus, .form-group textarea:focus, .form-group select:focus { outline: none; border-color: #1da1f2; }
        .form-group textarea { resize: vertical; min-height: 100px; font-family: inherit; }
        .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 15px; }
        .generate-btn { background: linear-gradient(135deg, #1da1f2, #1991db); color: white; border: none; padding: 15px 30px; border-radius: 12px; font-weight: 700; cursor: pointer; width: 100%; margin-top: 20px; transition: transform 0.2s ease; }
        .generate-btn:hover { transform: translateY(-2px); }
        .tweet-preview { background: white; border-bottom: 1px solid rgb(239, 243, 244); padding: 12px 16px; margin-bottom: 0; box-shadow: none; }
        .tweet-header { display: flex; align-items: flex-start; margin-bottom: -19px; }
        .tweet-avatar { width: 40px; height: 40px; border-radius: 50%; margin-right: 6px; object-fit: cover; background: #e1e8ed; display: flex; align-items: center; justify-content: center; font-size: 16px; color: #657786; flex-shrink: 0; }
        .tweet-user-info { flex: 1; display: flex; align-items: center; gap: 3px; flex-wrap: wrap; }
        .tweet-name, .tweet-handle, .tweet-time { line-height: 1; }
        .tweet-name { font-weight: 700; color: rgb(15, 20, 25); font-size: 15px; }
        .tweet-handle { color: rgb(83, 100, 113); font-size: 15px; font-weight: 400; }
        .tweet-time { color: rgb(83, 100, 113); font-size: 15px; }
        .tweet-time::before { content: "·"; margin: 0 4px; }
        .tweet-content { font-size: 15px; line-height: 1.15; color: rgb(15, 20, 25); margin: -10px 0 12px 52px; word-wrap: break-word; }
        .tweet-stats { display: flex; justify-content: space-between; max-width: 425px; color: rgb(83, 100, 113); font-size: 13px; margin-left: 52px; }
        .tweet-stat { display: flex; align-items: center; gap: 4px; cursor: pointer; transition: color 0.2s ease; padding: 8px; border-radius: 20px; margin: -8px; }
        .tweet-stat:hover { background-color: rgba(29, 161, 242, 0.1); color: #1da1f2; }
        .tweet-stat svg, .tweet-stat .icon { width: 18px; height: 18px; fill: currentColor; }
        .comment-stat svg, .comment-stat .icon { width: 18px; height: 18px; fill: currentColor; }
        .comment-preview { background: white; border-bottom: 1px solid rgb(239, 243, 244); padding: 12px 16px; margin-left: 0; margin-bottom: 0; box-shadow: none; }
        .comment-header { display: flex; align-items: flex-start; margin-bottom: -10px; }
        .comment-avatar { width: 32px; height: 32px; border-radius: 50%; margin-right: 6px; object-fit: cover; background: #e1e8ed; display: flex; align-items: center; justify-content: center; font-size: 14px; color: rgb(83, 100, 113); flex-shrink: 0; }
        .comment-content { font-size: 15px; line-height: 1.15; color: rgb(15, 20, 25); margin: -12px 0 8px 44px; }
        .comment-stats { display: flex; align-items: center; justify-content: space-between; color: rgb(83, 100, 113); font-size: 13px; margin-left: 44px; flex-wrap: nowrap; max-width: 425px; white-space: nowrap; }
        .comment-stat { display: inline-flex; align-items: center; gap: 6px; cursor: pointer; padding: 8px; border-radius: 20px; margin: -8px; transition: background-color 0.2s ease, color 0.2s ease; line-height: 1; }
        .comment-stat:hover { background-color: rgba(29, 161, 242, 0.1); color: #1da1f2; }
        .tweet-image, .comment-image { width: 100%; max-width: 100%; border-radius: 16px; margin: 12px 0; border: 1px solid rgb(207, 217, 222); margin-left: 52px; max-width: calc(100% - 52px); }
        .comment-preview .comment-image { margin-left: 44px; max-width: calc(100% - 44px); }
        .export-btn { background: #10b981; color: white; border: none; padding: 12px 24px; border-radius: 10px; font-weight: 600; cursor: pointer; margin-top: 20px; transition: background 0.2s ease; }
        .export-btn:hover { background: #059669; }
        .hidden { display: none; }
        @media (max-width: 768px) {
          .main-content { grid-template-columns: 1fr; }
          .editor-panel { border-right: none; border-bottom: 1px solid #e2e8f0; }
          .form-row { grid-template-columns: 1fr; }
        }
      `}</style>
    </div>
  );
}


