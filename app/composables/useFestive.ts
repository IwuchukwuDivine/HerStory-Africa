/**
 * Holiday dressing: the hat on the logo, the lights under the navbar, the snow.
 *
 * Every page is prerendered, so the season is decided in the browser after
 * mount, never at build time. That way it starts and ends on its own without a
 * deploy, and the static HTML always matches on hydration.
 *
 * Runs 1 December to 6 January. Add `?festive=1` to any URL to preview it at
 * another time of year (it lasts until the page is reloaded without it).
 */
function isFestiveSeason(date: Date): boolean {
  const month = date.getMonth();
  return month === 11 || (month === 0 && date.getDate() <= 6);
}

export default () => {
  const festive = useState<boolean>("festive", () => false);

  function checkSeason() {
    const preview =
      new URLSearchParams(window.location.search).get("festive") === "1";
    festive.value = festive.value || preview || isFestiveSeason(new Date());
  }

  return { festive: readonly(festive), checkSeason };
};
