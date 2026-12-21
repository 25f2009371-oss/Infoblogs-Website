import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axiosClient from "../api/axiosClient";

export default function Home() {
  const [blogs, setBlogs] = useState([]);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        setLoading(true);
        const res = await axiosClient.get(`/blogs?search=${search}&page=${page}`);
        setBlogs(res.data.blogs || res.data || []);
      } catch (err) {
        // Backend /api/blogs route not connected yet
        setBlogs([]);
      } finally {
        setLoading(false);
      }
    };
    fetchBlogs();
  }, [search, page]);

  return (
    <div className="container py-4">
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-4 gap-3">
        <div>
          <h2 className="fw-bold mb-0">Latest Blogs</h2>
          <p className="text-muted mb-0">Discover articles from InfoBlog authors</p>
        </div>
        <input
          type="text"
          className="form-control w-auto"
          style={{ minWidth: "260px" }}
          placeholder="Search by title, author, or tag..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
        />
      </div>

      {loading ? (
        <p className="text-muted">Loading blogs...</p>
      ) : blogs.length === 0 ? (
        <div className="alert alert-info">
          No blogs yet. Connect your Express <code>/api/blogs</code> route or publish a blog to see posts here.
        </div>
      ) : (
        <div className="row g-4">
          {blogs.map((blog) => (
            <div className="col-md-6" key={blog.id}>
              <div className="card h-100 shadow-sm border-0">
                <div className="card-body d-flex flex-column">
                  <span className="badge bg-primary align-self-start mb-2">
                    {blog.tag || "General"}
                  </span>
                  <h5 className="card-title fw-bold">{blog.title}</h5>
                  <p className="card-text text-muted flex-grow-1">
                    {blog.content?.slice(0, 120)}...
                  </p>
                  <div className="d-flex justify-content-between align-items-center mt-3">
                    <small className="text-secondary">
                      By <strong>{blog.author_name || "Author"}</strong>
                    </small>
                    <Link
                      to={`/blogs/${blog.id}`}
                      className="btn btn-sm btn-outline-primary"
                    >
                      Read More
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}