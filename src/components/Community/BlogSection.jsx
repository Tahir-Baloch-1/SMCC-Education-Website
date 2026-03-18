import React, { useState } from 'react';

const blogPosts = [
  {
    id: 1,
    title: 'Mastering React Server Components in 2024',
    excerpt: 'Server components are revolutionizing how we build web apps. Learn the best practices for performance and scalability in your next project.',
    category: 'WEB DEV',
    categoryColor: 'primary',
    date: 'Oct 12, 2024',
    author: 'David Miller',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCecYYiG4luvEejn0rcrCetkgZFbhuhR4Gjr-vzuSWQpMF7_4NnfRIJJMZ2SfLB4EDbxaF4ZCqBHdnpXxn_fdJHAwthrNjbliDWJpLTzAjlO-Fn0OP6VXqD-EKRty1ou21blX7DgnmNxGaB5lFb1dKlkGelafq1jTuszEbW6qFXLYaoQIyRh4Z4l3aTobdtd2dHUS1QPQKL90t_8vLUoT3Ios5P47g1wBD6v89wHHQ1qSpLP0zzUkb3Dqt4xdHZ5gL37b3zd_9TvzA'
  },
  {
    id: 2,
    title: 'How to Land Your First Cyber Security Job',
    excerpt: 'Breaking into the security industry can be tough. We\'ve compiled a roadmap for beginners to secure their first entry-level position.',
    category: 'CAREER',
    categoryColor: 'emerald',
    date: 'Oct 10, 2024',
    author: 'Emma Watson',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBHc3V6K6D5qMIIrJXiRxbZ7YYkGWA1Gxf4r_OWtG6eus-FvLhlxtInRBeKY3Vtbuu74rOp1Jiaz_gnqeEquOCPuJLMyQTxVXSB65Pz9aqKAertL0_9PNDpjR9kF8prlyDcyXnIEACPCl8a5khbBFlP_T51osb9jX3SP61LfCv3WneUD1QHgwFrK8DL7GKjDkzMVGCorZTgZ2YMxYD7fyWjC6bxiUmZfDLePxm-A1JF03wtAUiHm1bLs1EBPU-ai4d6-TSn0Vg17zw'
  },
  {
    id: 3,
    title: 'AI for Developers: Copilot or Competitor?',
    excerpt: 'Artificial Intelligence is changing the landscape. Explore how to leverage AI tools to increase your productivity as a developer.',
    category: 'AI',
    categoryColor: 'amber',
    date: 'Oct 08, 2024',
    author: 'Marcus Thorne',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBZlmO4OqtG5Rfq6VKTjNKa04dVXvwULSur25QTLEEIMRYSkfJKeCikLZAohiwbTZZvMbghFdvKl8pO4O8jJce_VMFysx0mSWhH6ka_sfOfHN_4gPiKS1Y7BWwHR5mZnr0NSDSWQelsdylpMQOQ-p6SIxQKf7FbFW7qqWBSPdjvChs8-a6DLjOYxTAyrF5c9wytNEfr4PjfCptHOmcsSbnkGDre0jD1hrX-on5krFYt3xqM3PQr4T5sFJXtd5qBJ34Qs44BkuJF-l4'
  },
  {
    id: 4,
    title: 'Scaling Your Freelance Business to 6 Figures',
    excerpt: 'Stop trading time for money. Learn the pricing strategies and client acquisition techniques that elite freelancers use.',
    category: 'FREELANCE',
    categoryColor: 'purple',
    date: 'Oct 05, 2024',
    author: 'Sophia Lane',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAeUUGhBIMFcdLDgwpL9dQ29MS-70qf3_KIubQeNq116GqktucFNdYO54jV43Rg8wnb7ROUnb2nYacGPFgK0TJ3Y7fz5tEJJi9Q1kuFb4bCuZYVUhyrYQ8z2rjOy-7m6oqXSpRi5mtd6AzIvGWZBmhPa1UZOGXSiPiH-Aa6QxDJW3om53GKH0eQbwnjqClrFd0BuKyBEcgLTxPvxzCH7M-iTb2hcLcroR-atEwhjEfoNlK4nRm1p_w1MShmmZf792z7EHLbdoORfc0'
  }
];

const categories = [
  { name: 'Web Development', count: 24 },
  { name: 'Artificial Intelligence', count: 18 },
  { name: 'Career Advice', count: 32 },
  { name: 'Freelancing', count: 12 },
  { name: 'Cyber Security', count: 9 }
];

const tags = ['React', 'Tailwind', 'Python', 'Figma', 'Portfolio', 'Interviews'];

const BlogSection = () => {
  const [viewMode, setViewMode] = useState('grid');

  return (
    <section className="blog-section">
      <div className="container">
        <div className="blog-layout">
          <div className="blog-main">
            <div className="blog-header">
              <h2>Latest from the Blog</h2>
              <div className="view-toggle">
                <button 
                  className={`view-btn ${viewMode === 'grid' ? 'active' : ''}`}
                  onClick={() => setViewMode('grid')}
                >
                  <span className="material-symbols-outlined">grid_view</span>
                </button>
                <button 
                  className={`view-btn ${viewMode === 'list' ? 'active' : ''}`}
                  onClick={() => setViewMode('list')}
                >
                  <span className="material-symbols-outlined">reorder</span>
                </button>
              </div>
            </div>
            <div className={`blog-posts ${viewMode}`}>
              {blogPosts.map(post => (
                <article key={post.id} className="blog-card">
                  <img src={post.image} alt={post.title} />
                  <div className="blog-content">
                    <div className="blog-meta">
                      <span className={`blog-category category-${post.categoryColor}`}>
                        {post.category}
                      </span>
                      <span className="blog-date">{post.date}</span>
                    </div>
                    <h3>{post.title}</h3>
                    <p>{post.excerpt}</p>
                    <div className="blog-footer">
                      <div className="blog-author">
                        <div className="author-avatar"></div>
                        <span>{post.author}</span>
                      </div>
                      <a href="#" className="read-more">
                        Read More
                        <span className="material-symbols-outlined">arrow_right_alt</span>
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
            <div className="load-more">
              <button className="btn btn-outline">Load More Articles</button>
            </div>
          </div>
          
          <aside className="blog-sidebar">
            <div className="sidebar-widget">
              <h4>Categories</h4>
              <ul className="category-list">
                {categories.map((category, index) => (
                  <li key={index}>
                    <a href="#">
                      <span>{category.name}</span>
                      <span className="category-count">{category.count}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="sidebar-widget newsletter-widget">
              <h4>Stay Updated</h4>
              <p>Get the latest insights and community news weekly.</p>
              <input type="email" placeholder="Your email" />
              <button className="btn btn-primary">Subscribe Now</button>
            </div>
            
            <div className="sidebar-widget">
              <h4>Popular Tags</h4>
              <div className="tags-cloud">
                {tags.map((tag, index) => (
                  <a key={index} href="#" className="tag">{tag}</a>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
};

export default BlogSection;