import { useState } from "react";
import { Link } from "react-router-dom";
import { mockBlogs } from "../data/mockBlogs";

const BLOGS_PER_PAGE = 2;

export default function Home() {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  const filtered = mockBlogs.filter(
    (b) =>
      b.title.toLowerCase().includes(search.toLowerCase()) ||
      b.author_name.toLowerCase().includes(search.toLowerCase()) ||
      b.tag.toLowerCase().includes(search.toLowerCase())
  );

  const totalPages = Math.max(1, Math.ceil(filtered.length / BLOGS_PER_PAGE));
  const paginated = filtered.slice(
    (page - 1) * BLOGS_PER_PAGE,
    page * BLOGS_PER_PAGE
  );

  const handleSearch = (e) => {
    setSearch(e.target.value);
    setPage(1);
  };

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
          onChange={handleSearch}
        />
      </div>

      {paginated.length === 0 ? (
        <div className="alert alert-secondary">No blogs match your search.</div>
      ) : (
        <div className="row g-4">
          {paginated.map((blog) => (
            <div className="col-md-6" key={blog.id}>
              <div className="card h-100 shadow-sm border-0">
                <div className="card-body d-flex flex-column">
                  <span className="badge bg-primary align-self-start mb-2">
                    {blog.tag}
                  </span>
                  <h5 className="card-title fw-bold">{blog.title}</h5>
                  <p className="card-text text-muted flex-grow-1">
                    {blog.content.slice(0, 120)}...
                  </p>
                  <div className="d-flex justify-content-between align-items-center mt-3">
                    <small className="text-secondary">
                      By <strong>{blog.author_name}</strong> · {blog.created_at}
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

      {/* Pagination */}
      <nav className="mt-4 d-flex justify-content-center">
        <ul className="pagination">
          <li className={`page-item ${page === 1 ? "disabled" : ""}`}>
            <button className="page-link" onClick={() => setPage(page - 1)}>
              Previous
            </button>
          </li>
          {Array.from({ length: totalPages }, (_, i) => (
            <li
              key={i + 1}
              className={`page-item ${page === i + 1 ? "active" : ""}`}
            >
              <button className="page-link" onClick={() => setPage(i + 1)}>
                {i + 1}
              </button>
            </li>
          ))}
          <li className={`page-item ${page === totalPages ? "disabled" : ""}`}>
            <button className="page-link" onClick={() => setPage(page + 1)}>
              Next
            </button>
          </li>
        </ul>
      </nav>
    </div>
  );
}