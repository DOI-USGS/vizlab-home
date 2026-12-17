// USGS GitLab is hosted at code.usgs.gov; all other code links are on GitHub
export const getCodeHost = (url) =>
  url?.startsWith("https://code.usgs.gov/")
    ? { label: "GitLab", iconName: "gitlab" }
    : { label: "GitHub", iconName: "github" }
