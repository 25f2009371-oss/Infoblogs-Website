import { useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { mockBlogs } from "../data/mockBlogs";
import { useAuth } from "../context/AuthContext";

export default function BlogDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const blog = mockBlogs.find((b) => b.id === Number(id));
  const [comments, setComments] = useState([
    { id: 1, user: "Riya", text: "Great explanation of RBAC!" },
  ]);
  const [newComment, setNewComment] = useState("");

  if (!blog) {
    return (
      <div className="container py-5">
        <div className="alert alert-warning">Blog not found.</div>
        <Link to="/" className="btn btn-secondary">Back to Home</Link>
      </div>
    );
  }

  const isOwner = user && user.role === "author" && user.id === blog.author_id;

  const handleAddComment = (e) => {
    e.preventDefault();
    if (!newComment.trim()) return;
    setComments([
      ...comments,
      { id: Date.now(), user: user.name, text: newComment },
    ]);
    setNewComment("");
  };

  const handleDeleteBlog = () => {
    alert("Blog deleted (mock mode).");
    navigate("/");
  };

  return (
    <div className="container py-4" style={{ maxWidth: "800px" }}>
      <Link to="/" className="btn btn-sm btn-outline-secondary mb-3">
        ← Back to Blogs
      </Link>

      <div className="card shadow-sm border-0 p-4 mb-4">
        <span className="badge bg-primary align-self-start mb-2">{blog.tag}</span>
        <h2 className="fw-bold">{blog.title}</h2>
        <p className="text-muted small">
          By <strong>{blog.author_name}</strong> · {blog.created_at}
        </p>
        <hr />
        <p style={{ lineHeight: "1.8" }}>{blog.content}</p>

        {isOwner && (
          <div className="d-flex gap-2 mt-3">
            <Link to={`/edit/${blog.id}`} className="btn btn-warning btn-sm">
              Edit Blog
            </Link>
            <button onClick={handleDeleteBlog} className="btn btn-danger btn-sm">
              Delete Blog
            </button>
          </div>
        )}
      </div>

      {/* Comments Section */}
      <div className="card shadow-sm border-0 p-4">
        <h5 className="fw-bold mb-3">Comments ({comments.length})</h5>

        {user ? (
          <form onSubmit={handleAddComment} className="mb-4">
            <textarea
              className="form-control mb-2"
              rows="2"
              placeholder="Write a comment..."
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
            />
            <button className="btn btn-primary btn-sm" type="submit">
              Post Comment
            </button>
          </form>
        ) : (
          <p className="text-muted small">
            <Link to="/login">Login</Link> to add a comment.
          </p>
        )}

        {comments.map((c) => (
          <div key={c.id} className="border-bottom pb-2 mb-2">
            <strong className="small">{c.user}</strong>
            <p className="mb-0">{c.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}