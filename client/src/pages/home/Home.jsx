import React, { useContext, useEffect, useMemo, useRef, useState } from 'react'
import "./home.css"
import Header from '../../components/header/Header'
import Posts from '../../components/posts/Posts'
import axios from "axios"
import { useLocation } from 'react-router-dom'
import Loading from '../loading/Loading.jsx'
import Footer from '../../components/footer/Footer.jsx'
import { Context } from '../../context/Context.js'

const sorters = {
  oldest: (a, b) => new Date(a.createdAt) - new Date(b.createdAt),
  latest: (a, b) => new Date(b.createdAt) - new Date(a.createdAt),
  popular: (a, b) => (b.likes?.length || 0) - (a.likes?.length || 0),
}

const Home = () => {
  const [posts, setPosts] = useState([]); // full, de-duplicated list
  const { user } = useContext(Context)
  const { search } = useLocation();
  const [loading, setLoading] = useState(true);
  const [getsavedata, setGetsavedata] = useState([]);
  const [lazyLoading, setLazyLoading] = useState(false);
  const [displayedCount, setDisplayedCount] = useState(0); // how many to show
  const [sortBy, setSortBy] = useState('oldest'); // default: oldest -> newest
  const postsPerLoad = 3;

  // Refs so load-more is safe against the stale-closure / rapid-scroll race
  // that used to append the same posts twice (duplicates).
  const postsRef = useRef([]);
  const displayedCountRef = useRef(0);
  const loadingRef = useRef(false);

  useEffect(() => {
    postsRef.current = posts;
    displayedCountRef.current = displayedCount;
  }, [posts, displayedCount]);

  useEffect(() => {
    const fetchPosts = async () => {
      const res = await axios.get("https://events-and-news-web-backend.vercel.app/api/posts" + search)
      if (user) {
        // A failed save-fetch must not block the main posts list from
        // showing (e.g. backend 500 or a stale user id).
        try {
          const res2 = await axios.get("https://events-and-news-web-backend.vercel.app/api/post/save/" + user._id);
          setGetsavedata(res2.data || []);
        } catch (error) {
          setGetsavedata([]);
        }
      }
      // De-dupe the fetched list itself by id, in case the API ever returns repeats.
      const unique = res.data.filter((p, i, arr) => arr.findIndex(x => x._id === p._id) === i);
      setPosts(unique);
      setDisplayedCount(postsPerLoad);
      loadingRef.current = false;
      setLoading(false);
    }
    fetchPosts()
  }, [search, user]);

  // Sort the FULL list, then slice the top `displayedCount`. This keeps every
  // new load-more batch appended at the very bottom, so already-loaded posts
  // never move and the entrance animation order stays predictable.
  const visiblePosts = useMemo(() => {
    const sorted = [...posts].sort(sorters[sortBy] || sorters.oldest);
    return sorted.slice(0, displayedCount);
  }, [posts, sortBy, displayedCount]);

  const loadMorePosts = () => {
    if (loadingRef.current || displayedCountRef.current >= postsRef.current.length) return;
    loadingRef.current = true;
    setLazyLoading(true);

    setTimeout(() => {
      setDisplayedCount(c => Math.min(c + postsPerLoad, postsRef.current.length));
      setLazyLoading(false);
      loadingRef.current = false;
    }, 1000);
  };

  useEffect(() => {
    const handleScroll = () => {
      if (window.innerHeight + document.documentElement.scrollTop >= document.documentElement.offsetHeight - 600) {
        loadMorePosts();
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
    // eslint-disable-next-line
  }, [displayedCount, posts, sortBy, lazyLoading]);

  return (
    <>
      <Header totalArticles={posts.length} />
      <div className='home'>
        {loading ? (
          <Loading />
        ) : (
          <div className='allposts' id='all-posts'>
            <Posts
              posts={visiblePosts}
              getsavedata={getsavedata}
              totalArticles={posts.length}
              sortBy={sortBy}
              setSortBy={setSortBy}
            />
            {lazyLoading && <p className='Lazyloading'><Loading /></p>}
          </div>
        )}
      </div>
      <Footer/>
    </>
  )
}

export default Home
