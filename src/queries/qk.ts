import type { FeedType } from "../types/FeedType";

export const qk = {
  hasVoted: (pollId: number) => ["poll_votes", pollId],
  notification: (id: number) => ["notification", id],
  pollChoice: (pollId: number) => ["poll_choices", pollId],
  post: (postId: number) => ["post", postId],
  topFiveUsers: () => ["topFiveUsers"],
  user: (id: number) => ["user", id],
  userSearch: (query: string) => ["userSearch", query],
  feed: (type: FeedType, userId: number) => ["feed", type, userId],
  currentUser: () => ["currentUser"],
  discoverUsers: () => ["discoverUsers"],
  unseenNotifications: () => ["unseenNotifications"],
};
