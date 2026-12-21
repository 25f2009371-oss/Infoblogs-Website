import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { mockBlogs } from "../data/mockBlogs";

export default function CreateEditBlog() {
  const { id } = useParams();
  const navigate = useNavigate();
  const existing = id ? mockBlogs.find((b) => b.id === Number(id)) : null;

  const [title, setTitle] = useState(existing?.title || "");
  const [tag, setTag] = useState(existing?.tag || "Backend");
  const [content, setContent] = useState(existing?.content || "");

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(existing ? "Blog updated (mock mode)!" : "Blog published (mock mode)!");
    navigate("/");
  };

  return (
    <div className="container py-4" style={{ maxWidth: "700px" }}>
      <div className="card shadow-sm border-0 p-4">
        <h3 className="fw-bold mb-3">
          {existing ? "Edit Blog" : "Write a New Blog"}
        </h3>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Title</label>
            <input
              type="text"
              className="form-control"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>
          <div className="mb-3">
            <label className="form-label">Tag</label>
            <select
              className="form-select"
              value={tag}
              onChange={(e) => setTag(e.target.value)}
            >
              <option>Backend</option>
              <option>Frontend</option>
              <option>Database</option>
              <option>Security</option>
            </select>
          </div>
          <div className="mb-3">
            <label className="form-label">Content</label>
            <textarea
              className="form-control"
              rows="6"
              required
              value={content}
              onChange={(e) => setContent(e.target.value)}
            />
          </div>
          <button type="submit" className="btn btn-primary">
            {existing ? "Save Changes" : "Publish Blog"}
          </button>
        </form>
      </div>
    </div>
  );
}