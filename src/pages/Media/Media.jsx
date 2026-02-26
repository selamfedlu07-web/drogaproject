// src/pages/Media/Media.jsx
import React from 'react';
import './Media.css';

const Media = () => {
  const mediaPosts = [
    {
      id: 1,
      category: "Business",
      title: "THE POWER OF A STRONG BUSINESS STRATEGY",
      content: "A strong business strategy is the foundation of success. It utilizes visual vision, customized resources, and resource.",
      type: "text"
    },
    {
      id: 2,
      category: "Technology",
      title: "TYPE (ERP) Filters",
      subtitle: "FIRST PERIOD",
      content: "Enterprise Resource Planning (ERP) systems streamline business processes across departments.",
      type: "tech"
    },
    {
      id: 3,
      category: "Technology",
      title: "Smart code Stronger businesses.",
      content: "Our development approach focuses on creating efficient, scalable code that powers stronger business solutions.",
      type: "text"
    }
  ];

  const teamLinks = [
    {
      id: 1,
      url: "C:\\Users\\www.creative.com\\blog\\2023-2024-01-03",
      description: "Team updates and insights from 2023-2024"
    }
  ];

  return (
    <div className="media-page">
      {/* Hero Section - OUR WORK */}
      <section className="media-hero">
        <div className="container">
          <h1 className="hero-title">OUR WORK</h1>
          <div className="media-url">
            <a href="https://www.drogaconsulting.com/media" target="_blank" rel="noopener noreferrer">
              https://www.drogaconsulting.com/media
            </a>
          </div>
          <div className="search-box hero-search">
            <input type="text" placeholder="Type here to search" />
          </div>
          <div className="scroll-down">
            SCROLL DOWN
          </div>
        </div>
      </section>

      {/* Media Content Section */}
      <section className="media-content">
        <div className="container">
          {/* Header */}
          <div className="media-header">
            <h1>MEDIA</h1>
            <p className="subtitle">Behind the Vision, some of our social media posts</p>
          </div>

          {/* Media Posts */}
          <div className="posts-container">
            {mediaPosts.map((post) => (
              <div key={post.id} className={`media-post ${post.type}`}>
                <div className="post-category">{post.category}</div>
                <div className="post-content">
                  <h2 className="post-title">{post.title}</h2>
                  {post.subtitle && <h3 className="post-subtitle">{post.subtitle}</h3>}
                  <p className="post-description">{post.content}</p>
                </div>
              </div>
            ))}

            {/* Search Box in Content */}
            <div className="content-search-box">
              <input type="text" placeholder="TYPE here to search" />
            </div>

            {/* Team Section */}
            <div className="team-section">
              <div className="team-header">Team</div>
              <div className="team-links">
                {teamLinks.map((link) => (
                  <div key={link.id} className="team-link">
                    <a href={link.url} target="_blank" rel="noopener noreferrer">
                      {link.url}
                    </a>
                    <p className="link-description">{link.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Media;