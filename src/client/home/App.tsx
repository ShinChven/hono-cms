import React, { useState, useEffect } from 'react'
import '../index.css'

export default function App() {
  const [posts, setPosts] = useState([])

  useEffect(() => {
    // In a real SSR app, you might fetch data on the server and pass it as props
    // For now, we'll fetch on client for simplicity or hydration
    fetch('/api/posts')
      .then(res => res.json())
      .then(data => setPosts(data))
      .catch(err => console.error(err))
  }, [])

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <header className="mb-8">
        <h1 className="text-4xl font-bold text-gray-800">My CMS Blog</h1>
        <p className="text-gray-600">Built with Hono, React, and Vite</p>
      </header>
      <main className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {posts.length > 0 ? (
          posts.map((post: any) => (
            <article key={post.id} className="bg-white p-6 rounded-lg shadow-md">
              <h2 className="text-2xl font-semibold mb-2">{post.title}</h2>
              <p className="text-gray-700">{post.content}</p>
              <div className="mt-4 text-sm text-gray-500">
                Posted on {new Date(post.createdAt).toLocaleDateString()}
              </div>
            </article>
          ))
        ) : (
          <p className="col-span-full text-center text-gray-500">No posts found. Login to console to add some.</p>
        )}
      </main>
      <footer className="mt-12 text-center text-gray-500">
        <a href="/console" className="text-blue-500 hover:underline">Go to Console</a>
      </footer>
    </div>
  )
}
