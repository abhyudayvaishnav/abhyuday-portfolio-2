export default async function handler(req, res) {
  const username = "abhyudayvaishnav";
  try {
    const [userResponse, reposResponse] = await Promise.all([
      fetch(`https://api.github.com/users/${username}`, {
        headers: { "Accept": "application/vnd.github+json" }
      }),
      fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=6`, {
        headers: { "Accept": "application/vnd.github+json" }
      })
    ]);
    if (!userResponse.ok) throw new Error("GitHub profile could not be loaded");
    const [user, repos] = await Promise.all([userResponse.json(), reposResponse.json()]);
    res.setHeader("Cache-Control", "s-maxage=900, stale-while-revalidate=3600");
    return res.status(200).json({
      publicRepos: user.public_repos,
      followers: user.followers,
      repos: (Array.isArray(repos) ? repos : []).map(repo => ({
        name: repo.name,
        description: repo.description,
        language: repo.language,
        url: repo.html_url
      }))
    });
  } catch (error) {
    return res.status(200).json({ error: error.message || "Could not load GitHub profile" });
  }
}
