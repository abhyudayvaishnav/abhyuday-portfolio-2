export default async function handler(req, res) {
  const username = "abhyudaynarayanvaishnav";
  const query = `query userProfile($username: String!) {
    matchedUser(username: $username) {
      profile { ranking }
      submitStats { acSubmissionNum { difficulty count submissions } }
    }
  }`;
  try {
    const response = await fetch("https://leetcode.com/graphql/", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Referer": "https://leetcode.com/",
        "User-Agent": "Mozilla/5.0 portfolio-profile-stats"
      },
      body: JSON.stringify({ query, variables: { username } })
    });
    if (!response.ok) throw new Error("LeetCode public endpoint is unavailable");
    const result = await response.json();
    const user = result?.data?.matchedUser;
    if (!user) throw new Error("LeetCode profile data unavailable");
    const counts = user.submitStats.acSubmissionNum || [];
    const count = difficulty => counts.find(row => row.difficulty === difficulty)?.count ?? 0;
    res.setHeader("Cache-Control", "s-maxage=900, stale-while-revalidate=3600");
    return res.status(200).json({
      totalSolved: count("All"),
      easySolved: count("Easy"),
      mediumSolved: count("Medium"),
      hardSolved: count("Hard"),
      ranking: user.profile?.ranking ?? null
    });
  } catch (error) {
    res.setHeader("Cache-Control", "s-maxage=120, stale-while-revalidate=300");
    return res.status(200).json({ error: error.message || "Could not load LeetCode statistics" });
  }
}
