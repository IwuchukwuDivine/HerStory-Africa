import { useAppStore } from "~/store/app";

export default () => {
  const store = useAppStore();
  const {
    readArticles,
    readWomen,
    favoriteWomen,
    favoriteArticles,
    reflectionResponses,
    hasSeenNewsletterPrompt,
    subscribedEmail,
    isSubscribed,
    preferredVoiceName,
    playbackSpeed,
    festiveSnow,
  } = storeToRefs(store);

  return {
    readArticles,
    readWomen,
    favoriteWomen,
    favoriteArticles,
    reflectionResponses,
    hasSeenNewsletterPrompt,
    subscribedEmail,
    isSubscribed,
    preferredVoiceName,
    playbackSpeed,
    festiveSnow,
    setValue: store.setValue,
    toggleFavorite: store.toggleFavorite,
    markAsRead: store.markAsRead,
    isFavorite: store.isFavorite,
    isRead: store.isRead,
    setSubscribed: store.setSubscribed,
    saveReflection: store.saveReflection,
    getReflection: store.getReflection,
  };
};
