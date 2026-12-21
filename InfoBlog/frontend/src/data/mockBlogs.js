export const mockBlogs = [
  {
    id: 1,
    title: "Understanding RBAC in Web Applications",
    content:
      "Role-Based Access Control (RBAC) restricts system access to authorized users based on their role. In InfoBlog, Authors can create, edit, and delete their own posts, while Readers can read, search, and comment.",
    author_id: 101,
    author_name: "Ayush Karn",
    tag: "Backend",
    created_at: "2026-12-18",
  },
  {
    id: 2,
    title: "JWT Authentication Explained Simply",
    content:
      "JSON Web Tokens let your Express backend verify who is making a request without storing sessions in memory. The server signs a token on login, and React sends it in the Authorization header.",
    author_id: 101,
    author_name: "Ayush Karn",
    tag: "Security",
    created_at: "2026-12-19",
  },
  {
    id: 3,
    title: "Why PostgreSQL Is Great for Blogging Platforms",
    content:
      "Relational tables for users, blogs, and comments with foreign keys and ON DELETE CASCADE keep your data consistent and make joins fast for pagination and search.",
    author_id: 102,
    author_name: "Riya Sharma",
    tag: "Database",
    created_at: "2026-12-20",
  },
  {
    id: 4,
    title: "Building Clean UIs Fast with React & Bootstrap",
    content:
      "Bootstrap's grid system, cards, badges, and utility classes let you build a responsive frontend quickly so you can spend more time on API logic and database design.",
    author_id: 102,
    author_name: "Riya Sharma",
    tag: "Frontend",
    created_at: "2026-12-21",
  },
];