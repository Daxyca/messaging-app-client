import { Link } from "react-router";
import { format } from "date-fns";

export default function PostCard({ post }) {
  const { id, title, content, createdAt, updatedAt, user } = post;
  return (
    <div className="post-card card">
      <h3 className="post-card-title">
        <Link to={`/posts/${id}`}>{title}</Link>
      </h3>
      <p>Written by user: {user.username}</p>
      <p>Posted date: {format(new Date(createdAt), "LLL dd yyyy")}</p>
      <p>Last updated: {format(new Date(updatedAt), "LLL dd yyyy")}</p>
      <p>{content}</p>
    </div>
  );
}
