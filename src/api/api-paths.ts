
const API_PREFIX = ""
const API_PATH = ""
const BASE = API_PREFIX + API_PATH

export const apiPaths = {
  auth: {
    base: `${BASE}/auth`,
    googleLogin: `${BASE}/auth/google-login`,
    updateProfile: `${BASE}/auth/update-profile`,
    me: `${BASE}/auth/me`,
    demoSignup: `${BASE}/auth/demo-signup`,
  },

  bookmarks: {
    base: `${BASE}/bookmarks`,
    create: `${BASE}/bookmarks/create`,
    delete: `${BASE}/bookmarks/delete`,
  },

  follows: {
    base: `${BASE}/follows`,
    follow: `${BASE}/follows/follow`,
    unfollow: `${BASE}/follows/unfollow`,
  },

  likes: {
    base: `${BASE}/likes`,
    create: `${BASE}/likes/create`,
    delete: `${BASE}/likes/delete`,
  },

  notifications: {
    base: `${BASE}/notifications`,
    getNotifications: `${BASE}/notifications/get-notifications`,
    getUnseen: `${BASE}/notifications/get-unseen`,
  },

  retweets: {
    base: `${BASE}/retweets`,
    create: `${BASE}/retweets/create`,
    delete: `${BASE}/retweets/delete`,
  },

  users: {
    base: `${BASE}/users`,
    getUser: `${BASE}/users/get-user`,
    getUsers: `${BASE}/users/get-users`,
    topFive: `${BASE}/users/get-top-five`,
    getAdminUser: `${BASE}/users/getAdminUser`,
    search: `${BASE}/users/search`,
    getDiscover: `${BASE}/users/get-discover`,
  },

  feed: {
    base: `${BASE}/feed`,
    getFeedPage: `${BASE}/feed/get-feed-page`,
  },

  polls: {
    base: `${BASE}/polls`,
    choices: (pollId: string | number) => `${BASE}/polls/${pollId}/choices`,
    submitVote: `${BASE}/polls/submit-vote`,
    getPollVote: (pollId: string | number) => `${BASE}/polls/${pollId}/getPollVote`,
  },

  posts: {
    base: `${BASE}/posts`,
    getPosts: `${BASE}/posts/get-posts`,
    getPost: (id: string | number) => `${BASE}/posts/get-post/${id}`,
    delete: `${BASE}/posts/delete`,
    pin: `${BASE}/posts/pin`,
    unpin: `${BASE}/posts/unpin`,
    create: `${BASE}/posts/create`,
  },

  trends: {
    base: `${BASE}/trends`,
    get: `${BASE}/trends/get`,
    getTopFive: `${BASE}/trends/get-top-five`,
  },
}