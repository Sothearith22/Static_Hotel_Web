import React, { useState } from "react";
import { BlogPost, Comment } from "../types";
import { BLOG_POSTS, CATEGORIES, ALL_TAGS, LATEST_POSTS_WIDGET } from "../data";
import { 
  Search, 
  Clock, 
  Tag, 
  ArrowRight, 
  ChevronRight, 
  X, 
  MessageCircle, 
  Sparkles, 
  Send, 
  HelpCircle 
} from "lucide-react";

export default function BlogTabView() {
  const [posts, setPosts] = useState<BlogPost[]>(BLOG_POSTS);
  
  // Search and Filter States
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedTag, setSelectedTag] = useState<string | null>(null);

  // Read Modal state
  const [activeReadPost, setActiveReadPost] = useState<BlogPost | null>(null);

  // New Comment input state
  const [commentName, setCommentName] = useState("");
  const [commentText, setCommentText] = useState("");

  // Category statistics mapper helper
  const getCategoryCount = (catName: string) => {
    if (catName === "All") return BLOG_POSTS.length;
    return BLOG_POSTS.filter(p => p.category === catName).length;
  };

  // Filter computation logic
  const filteredPosts = posts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          post.snippet.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          post.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
    
    const matchesCategory = selectedCategory === "All" || post.category === selectedCategory;
    const matchesTag = !selectedTag || post.tags.includes(selectedTag);

    return matchesSearch && matchesCategory && matchesTag;
  });

  // Handle adding custom comment inside read modal
  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentName || !commentText || !activeReadPost) return;

    const newComment: Comment = {
      id: Math.random().toString(),
      name: commentName,
      text: commentText,
      date: new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })
    };

    const updatedPosts = posts.map(p => {
      if (p.id === activeReadPost.id) {
        return {
          ...p,
          comments: [...p.comments, newComment]
        };
      }
      return p;
    });

    setPosts(updatedPosts);
    // Update active modal post to show current comment list instantly
    setActiveReadPost({
      ...activeReadPost,
      comments: [...activeReadPost.comments, newComment]
    });

    // Reset inputs
    setCommentName("");
    setCommentText("");
  };

  return (
    <div className="space-y-0">
      
      {/* Blog Page Hero Banner Title */}
      <section className="bg-background py-16 border-b border-surface-taupe">
        <div className="max-w-7xl mx-auto px-4 md:px-8 text-center space-y-4">
          <h1 className="font-serif text-3xl md:text-5xl text-neutral-dark tracking-normal font-medium">
            Our Blog
          </h1>
          <div className="w-12 h-[1px] bg-accent-gold mx-auto" />
          <p className="font-sans text-xs md:text-sm text-neutral-muted max-w-lg mx-auto font-light leading-relaxed">
            Discover the blog where luxury, comfort, and adventure come together. Read expert reviews on hotel architecture, gastronomy, and local Canadian trails.
          </p>
        </div>
      </section>

      {/* Main Grid Content with Side widgets */}
      <section className="py-20 bg-background text-left">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Left Column: Posts Stream (8 Columns) */}
            <div className="lg:col-span-8 space-y-12">
              
              {/* Active filters summary */}
              {(selectedCategory !== "All" || selectedTag || searchQuery) && (
                <div className="flex flex-wrap items-center gap-2.5 p-4 bg-white rounded border border-surface-taupe text-xs md:text-sm">
                  <span className="text-neutral-muted uppercase tracking-wider font-bold shrink-0 text-[10px]">Active Filters:</span>
                  
                  {selectedCategory !== "All" && (
                    <span className="bg-surface-taupe px-3 py-1 rounded text-primary-brown font-semibold flex items-center gap-1.5 shadow-xs">
                      Category: {selectedCategory}
                      <button onClick={() => setSelectedCategory("All")} className="hover:text-red-500 font-bold font-sans">×</button>
                    </span>
                  )}

                  {selectedTag && (
                    <span className="bg-surface-taupe px-3 py-1 rounded text-primary-brown font-semibold flex items-center gap-1.5 shadow-xs">
                      Tag: {selectedTag}
                      <button onClick={() => setSelectedTag(null)} className="hover:text-red-500 font-bold font-sans">×</button>
                    </span>
                  )}

                  {searchQuery && (
                    <span className="bg-surface-taupe px-3 py-1 rounded text-primary-brown font-semibold flex items-center gap-1.5 shadow-xs">
                      Search: "{searchQuery}"
                      <button onClick={() => setSearchQuery("")} className="hover:text-red-500 font-bold font-sans">×</button>
                    </span>
                  )}

                  <button 
                    onClick={() => {
                      setSelectedCategory("All");
                      setSelectedTag(null);
                      setSearchQuery("");
                    }}
                    className="text-accent-gold underline hover:text-primary-brown font-bold text-xs uppercase ml-auto cursor-pointer focus:outline-none"
                  >
                    Clear All
                  </button>
                </div>
              )}

              {filteredPosts.length === 0 ? (
                <div className="bg-white rounded p-12 text-center border border-surface-taupe space-y-4">
                  <HelpCircle className="w-12 h-12 text-accent-gold/40 mx-auto" />
                  <h3 className="font-serif text-xl font-bold text-neutral-dark">No Articles Located</h3>
                  <p className="text-sm text-neutral-muted max-w-sm mx-auto">
                    No articles currently match your search query or filters. Simply clear active markers to explore all entries.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  {filteredPosts.map((post) => (
                    <div 
                      key={post.id}
                      onClick={() => setActiveReadPost(post)}
                      className="group bg-white rounded overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-surface-taupe/65 cursor-pointer flex flex-col justify-between h-full"
                    >
                      <div>
                        {/* Image overlay */}
                        <div className="relative aspect-[4/3] bg-surface-taupe overflow-hidden">
                          <img 
                            src={post.image} 
                            alt={post.title} 
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-102"
                          />
                          <span className="absolute top-4 left-4 bg-white/95 text-[10px] sm:text-xs font-bold uppercase tracking-wider text-accent-gold px-3.5 py-1.5 rounded shadow-xs font-sans">
                            {post.category}
                          </span>
                        </div>

                        {/* Text section */}
                        <div className="p-6 md:p-8 space-y-4">
                          <h3 className="font-serif text-lg md:text-xl text-neutral-dark group-hover:text-accent-gold transition-colors font-semibold leading-snug">
                            {post.title}
                          </h3>
                          <p className="font-sans text-xs md:text-sm text-neutral-muted leading-relaxed line-clamp-3 font-light">
                            {post.snippet}
                          </p>
                        </div>
                      </div>

                      {/* Footer read time */}
                      <div className="px-6 md:px-8 pb-6 pt-3 border-t border-surface-taupe flex items-center justify-between text-[11px] text-neutral-muted font-sans uppercase font-bold tracking-widest bg-background/25">
                        <span className="flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5 text-accent-gold" /> {post.readTime}
                        </span>
                        <button className="text-accent-gold font-bold inline-flex items-center gap-1 group-hover:translate-x-1.5 transition-transform text-xs cursor-pointer focus:outline-none">
                          Read More <ChevronRight className="w-4 h-4 shrink-0" />
                        </button>
                      </div>

                    </div>
                  ))}
                </div>
              )}

              {/* Load More Button matching Screen 2 */}
              {filteredPosts.length > 0 && (
                <div className="pt-6 text-center">
                  <button 
                    onClick={() => {
                      // Simulating loading more posts
                      alert("You have reached the end of Rith's curated digital archives.");
                    }}
                    className="bg-white border border-surface-taupe text-neutral-dark hover:border-accent-gold font-sans text-xs uppercase tracking-widest font-bold px-8 py-3.5 rounded shadow-xs transition-colors cursor-pointer focus:outline-none"
                  >
                    Load More
                  </button>
                </div>
              )}

            </div>

            {/* Right Column: Widgets Stack (4 Columns) */}
            <div className="lg:col-span-4 space-y-10">
              
              {/* Search Widget */}
              <div className="bg-white p-6 rounded border border-surface-taupe shadow-xs space-y-3 text-left">
                <h4 className="font-serif text-sm uppercase font-bold tracking-widest text-neutral-dark">Search Archives</h4>
                <div className="relative">
                  <input 
                    type="text"
                    placeholder="Type to search..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full border border-surface-taupe rounded pl-4 pr-10 py-3 text-sm text-neutral-dark focus:ring-1 focus:ring-accent-gold outline-none font-sans"
                  />
                  <Search className="w-4 h-4 text-neutral-muted absolute right-3 top-3.5" />
                </div>
              </div>

              {/* Category Widget */}
              <div className="bg-white p-6 rounded border border-surface-taupe shadow-xs space-y-4 text-left">
                <h4 className="font-serif text-sm uppercase font-bold tracking-widest text-neutral-dark">Browse Categories</h4>
                <div className="divide-y divide-surface-taupe">
                  {CATEGORIES.map((cat) => {
                    const isActive = selectedCategory === cat;
                    // Mock statistics sizes for side design
                    const statValues: Record<string, number> = {
                      "All": BLOG_POSTS.length,
                      "Adventure Stays": 130,
                      "Wellness & Relaxation": 80,
                      "Cultural Stays": 45,
                      "Historic Hotels": 100,
                      "Pet-Friendly Hotels": 80
                    };
                    return (
                      <button
                        key={cat}
                        onClick={() => {
                          setSelectedCategory(cat);
                          setSelectedTag(null);
                        }}
                        className={`w-full text-left py-3 text-xs md:text-sm font-sans flex items-center justify-between transition-colors focus:outline-none ${
                          isActive 
                            ? "text-accent-gold font-bold" 
                            : "text-neutral-muted hover:text-accent-gold"
                        }`}
                      >
                        <span className="tracking-wide">{cat}</span>
                        <span className="text-[10px] bg-surface-taupe px-2 py-0.5 rounded text-neutral-dark">
                          ({statValues[cat] || getCategoryCount(cat)})
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Daily / Latest Posts Widget */}
              <div className="bg-white p-6 rounded border border-surface-taupe shadow-xs space-y-4 text-left">
                <h4 className="font-serif text-sm uppercase font-bold tracking-widest text-neutral-dark">Latest Posts</h4>
                <div className="space-y-4">
                  {LATEST_POSTS_WIDGET.map((item, idx) => (
                    <div 
                      key={idx}
                      onClick={() => {
                        const original = BLOG_POSTS.find(p => p.id === item.id);
                        if (original) setActiveReadPost(original);
                      }}
                      className="flex items-center gap-4 group cursor-pointer"
                    >
                      <img 
                        src={item.image} 
                        alt="" 
                        className="w-16 h-16 object-cover rounded bg-surface-taupe group-hover:opacity-90 shrink-0"
                      />
                      <div className="space-y-1">
                        <h5 className="font-serif text-xs md:text-sm text-neutral-dark leading-snug group-hover:text-accent-gold transition-colors font-medium line-clamp-2">
                          {item.title}
                        </h5>
                        <span className="text-[9px] uppercase tracking-wider text-neutral-muted font-bold block flex items-center gap-1 font-sans">
                          <Clock className="w-3 h-3 text-accent-gold shrink-0" /> {item.readTime}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tags Cloud Widget */}
              <div className="bg-white p-6 rounded border border-surface-taupe shadow-xs space-y-4 text-left">
                <h4 className="font-serif text-sm uppercase font-bold tracking-widest text-neutral-dark">Tags Cloud</h4>
                <div className="flex flex-wrap gap-2">
                  {ALL_TAGS.map((tag) => {
                    const isActive = selectedTag === tag;
                    return (
                      <button
                        key={tag}
                        onClick={() => setSelectedTag(isActive ? null : tag)}
                        className={`text-[10px] uppercase tracking-widest font-bold px-3 py-2 rounded-full font-sans transition-colors focus:outline-none cursor-pointer ${
                          isActive 
                            ? "bg-accent-gold text-white shadow-xs" 
                            : "bg-surface-taupe text-neutral-muted hover:text-accent-gold"
                        }`}
                      >
                        {tag}
                      </button>
                    );
                  })}
                </div>
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* Immersive overlay Modal for reading selected blog post */}
      {activeReadPost && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto animate-fade-in-up border border-surface-taupe text-left">
            
            {/* Header */}
            <div className="sticky top-0 bg-white border-b border-surface-taupe px-6 py-4 flex justify-between items-center z-20">
              <div className="text-left">
                <span className="text-[10px] uppercase tracking-widest text-accent-gold font-bold">{activeReadPost.category}</span>
                <span className="text-xs text-neutral-muted ml-3">{activeReadPost.date}</span>
              </div>
              <button 
                onClick={() => {
                  setActiveReadPost(null);
                  setCommentName("");
                  setCommentText("");
                }}
                className="p-1.5 hover:bg-background rounded-full transition-colors text-neutral-muted hover:text-neutral-dark focus:outline-none"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Post details */}
            <div className="p-6 md:p-8 space-y-8">
              
              {/* Title & Author header */}
              <div className="space-y-3">
                <h2 className="font-serif text-2xl md:text-3xl text-neutral-dark font-medium leading-tight">{activeReadPost.title}</h2>
                <div className="flex items-center gap-3 text-xs text-neutral-muted font-sans font-light">
                  <div className="w-8 h-8 rounded-full bg-accent-gold/20 text-accent-gold flex items-center justify-center font-bold">
                    {activeReadPost.author.charAt(0).toUpperCase()}
                  </div>
                  <span>Written by <span className="font-semibold text-neutral-dark">{activeReadPost.author}</span></span>
                  <span>•</span>
                  <span>{activeReadPost.readTime}</span>
                </div>
              </div>

              {/* Big visual banner */}
              <div className="aspect-[21/9] rounded overflow-hidden shadow-md">
                <img src={activeReadPost.image} alt="" className="w-full h-full object-cover" />
              </div>

              {/* Rich Blog text parsed */}
              <div className="prose prose-stone max-w-none font-sans text-neutral-muted text-sm md:text-base leading-relaxed space-y-4 font-light">
                {activeReadPost.content.split("\n\n").map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>

              {/* Tags block */}
              <div className="flex flex-wrap items-center gap-1.5 pt-4 border-t border-surface-taupe text-neutral-muted text-xs">
                <Tag className="w-3.5 h-3.5 text-accent-gold shrink-0 mr-1" />
                {activeReadPost.tags.map((t, idx) => (
                  <span key={idx} className="bg-surface-taupe px-2.5 py-1 rounded text-[10px] uppercase font-bold tracking-wider font-sans text-neutral-dark">
                    {t}
                  </span>
                ))}
              </div>

              {/* Comments Section */}
              <div className="pt-6 border-t border-surface-taupe space-y-6">
                <div className="flex items-center gap-2">
                  <MessageCircle className="w-5 h-5 text-accent-gold" />
                  <h4 className="font-serif text-lg font-bold text-neutral-dark">Comments ({activeReadPost.comments.length})</h4>
                </div>

                {activeReadPost.comments.length === 0 ? (
                  <p className="text-xs md:text-sm text-neutral-muted italic font-sans font-light">Be the first to share your thoughts on this sanctuary entry.</p>
                ) : (
                  <div className="space-y-4">
                    {activeReadPost.comments.map((comment) => (
                      <div key={comment.id} className="bg-background/60 border border-surface-taupe rounded p-4 text-left space-y-1 text-xs md:text-sm font-sans font-light">
                        <div className="flex justify-between items-center border-b border-surface-taupe pb-1.5">
                          <span className="font-bold text-neutral-dark">{comment.name}</span>
                          <span className="text-[10px] text-neutral-muted">{comment.date}</span>
                        </div>
                        <p className="text-neutral-muted leading-relaxed pt-1.5">{comment.text}</p>
                      </div>
                    ))}
                  </div>
                )}

                {/* Comment Submission Form */}
                <form onSubmit={handleAddComment} className="bg-background/25 border border-surface-taupe rounded p-5 space-y-4">
                  <span className="text-[10px] uppercase font-bold text-accent-gold tracking-widest block">Write a Comment</span>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[9px] uppercase tracking-wider text-neutral-muted font-bold">Your Name</label>
                      <input 
                        type="text"
                        required
                        placeholder="E.g., Julian Mercer"
                        value={commentName}
                        onChange={(e) => setCommentName(e.target.value)}
                        className="w-full bg-white border border-surface-taupe rounded px-3 py-2 outline-none focus:ring-1 focus:ring-accent-gold text-xs md:text-sm text-neutral-dark font-sans"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[9px] uppercase tracking-wider text-neutral-muted font-bold">Your Thoughts</label>
                    <textarea 
                      rows={3}
                      required
                      placeholder="Share your feedback, trail suggestions, or room feedback..."
                      value={commentText}
                      onChange={(e) => setCommentText(e.target.value)}
                      className="w-full bg-white border border-surface-taupe rounded px-3 py-2 outline-none focus:ring-1 focus:ring-accent-gold text-xs md:text-sm text-neutral-dark font-sans resize-none"
                    />
                  </div>

                  <button 
                    type="submit"
                    className="bg-accent-gold text-white font-sans text-[10px] uppercase tracking-widest font-bold px-6 py-2.5 rounded hover:bg-primary-brown transition-colors flex items-center justify-center gap-1.5 cursor-pointer focus:outline-none"
                  >
                    <Send className="w-3 h-3" />
                    Submit Comment
                  </button>
                </form>

              </div>

            </div>

          </div>
        </div>
      )}

    </div>
  );
}
