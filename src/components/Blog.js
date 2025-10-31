import React from 'react';

const Blog = () => {
  const posts = [
    {
      id: 1,
      title: 'The Rise of AI in Software Development',
      excerpt: 'Exploring how artificial intelligence is transforming the way we build software, from code generation to automated testing.',
      date: '2023-10-01',
      author: 'Tech Blogger',
      image: 'https://via.placeholder.com/400x200?text=AI+in+Dev',
    },
    {
      id: 2,
      title: 'Automation Trends in DevOps',
      excerpt: 'A deep dive into the latest automation tools and practices that are revolutionizing DevOps workflows.',
      date: '2023-09-25',
      author: 'Tech Blogger',
      image: 'https://via.placeholder.com/400x200?text=Automation+in+DevOps',
    },
    {
      id: 3,
      title: 'Machine Learning in Cybersecurity',
      excerpt: 'How ML algorithms are enhancing threat detection and response in modern cybersecurity frameworks.',
      date: '2023-09-18',
      author: 'Tech Blogger',
      image: 'https://via.placeholder.com/400x200?text=ML+in+Cybersecurity',
    },
  ];

  return (
    <div className="min-h-screen bg-gray-100 py-8">
      <div className="max-w-4xl mx-auto px-4">
        <header className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">Tech Blog: AI & Automation Trends</h1>
          <p className="text-lg text-gray-600">Stay updated with the latest in artificial intelligence and automation technologies</p>
        </header>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <article key={post.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
              <img src={post.image} alt={post.title} className="w-full h-48 object-cover" />
              <div className="p-6">
                <h2 className="text-xl font-semibold text-gray-800 mb-2">{post.title}</h2>
                <p className="text-gray-600 mb-4">{post.excerpt}</p>
                <div className="flex justify-between items-center text-sm text-gray-500">
                  <span>{post.author}</span>
                  <span>{post.date}</span>
                </div>
                <button className="mt-4 bg-blue-500 hover:bg-blue-600 text-white font-medium py-2 px-4 rounded transition-colors duration-200">
                  Read More
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Blog;
