type SettableState = {
  hasSeenNewsletterPrompt: boolean;
  subscribedEmail: string;
  preferredVoiceName: string;
  playbackSpeed: number;
  festiveSnow: boolean;
};

/** The profile or article the reader last left unfinished ("Continue reading"). */
export interface LastOpened {
  type: "woman" | "article";
  slug: string;
  name: string;
  image: string;
  country: string;
  born: number | null;
  died: number | null;
  /** Text of the last h2 the reader scrolled past, "" before the first. */
  section: string;
  /** 0..1 document scroll fraction at the last update. */
  fraction: number;
  /** Reading time of the piece in minutes. */
  minutes: number;
  /** Date.now() of the last update. */
  at: number;
}

export const useAppStore = defineStore(
  "app",
  () => {
    const readArticles = ref<string[]>([]);
    const readWomen = ref<string[]>([]);
    const favoriteWomen = ref<string[]>([]);
    const favoriteArticles = ref<string[]>([]);
    const reflectionResponses = ref<Record<string, string>>({});
    const hasSeenNewsletterPrompt = ref(false);
    const subscribedEmail = ref("");
    const preferredVoiceName = ref("");
    const playbackSpeed = ref(1);
    const festiveSnow = ref(true);
    const lastOpened = ref<LastOpened | null>(null);
    const lastVisitAt = ref(0);

    const settableRefs: { [K in keyof SettableState]: Ref<SettableState[K]> } = {
      hasSeenNewsletterPrompt,
      subscribedEmail,
      preferredVoiceName,
      playbackSpeed,
      festiveSnow,
    };

    function setValue<K extends keyof SettableState>(key: K, value: SettableState[K]) {
      settableRefs[key].value = value;
    }

    function getList(
      kind: "favorite" | "read",
      type: "article" | "woman",
    ): Ref<string[]> {
      if (kind === "favorite")
        return type === "article" ? favoriteArticles : favoriteWomen;
      return type === "article" ? readArticles : readWomen;
    }

    function toggleFavorite(type: "article" | "woman", slug: string) {
      const list = getList("favorite", type);
      const idx = list.value.indexOf(slug);
      if (idx === -1) list.value.push(slug);
      else list.value.splice(idx, 1);
    }

    function markAsRead(type: "article" | "woman", slug: string) {
      const list = getList("read", type);
      if (!list.value.includes(slug)) list.value.push(slug);
    }

    function isFavorite(type: "article" | "woman", slug: string) {
      return getList("favorite", type).value.includes(slug);
    }

    function isRead(type: "article" | "woman", slug: string) {
      return getList("read", type).value.includes(slug);
    }

    function setSubscribed(email: string) {
      subscribedEmail.value = email;
      hasSeenNewsletterPrompt.value = true;
    }

    function saveReflection(slug: string, response: string) {
      reflectionResponses.value[slug] = response;
    }

    function getReflection(slug: string) {
      return reflectionResponses.value[slug] ?? '';
    }

    function setLastOpened(value: LastOpened) {
      lastOpened.value = value;
    }

    function clearLastOpened() {
      lastOpened.value = null;
    }

    function touchVisit() {
      lastVisitAt.value = Date.now();
    }

    const isSubscribed = computed(() => subscribedEmail.value !== "");

    return {
      readWomen,
      readArticles,
      favoriteWomen,
      favoriteArticles,
      reflectionResponses,
      hasSeenNewsletterPrompt,
      subscribedEmail,
      isSubscribed,
      preferredVoiceName,
      playbackSpeed,
      festiveSnow,
      lastOpened,
      lastVisitAt,
      setValue,
      toggleFavorite,
      markAsRead,
      isFavorite,
      isRead,
      setSubscribed,
      saveReflection,
      getReflection,
      setLastOpened,
      clearLastOpened,
      touchVisit,
    };
  },
  {
    persist: {
      storage: import.meta.client ? localStorage : undefined,
    },
  },
);
