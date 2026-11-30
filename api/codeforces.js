export default async function handler(req, res) {
  const handle = "AbhyudayNarayanVaishnav";
  try {
    const [infoResponse, ratingResponse, statusResponse] = await Promise.all([
      fetch(`https://codeforces.com/api/user.info?handles=${handle}`),
      fetch(`https://codeforces.com/api/user.rating?handle=${handle}`),
      fetch(`https://codeforces.com/api/user.status?handle=${handle}`)
    ]);
    const [info, ratings, submissions] = await Promise.all([
      infoResponse.json(), ratingResponse.json(), statusResponse.json()
    ]);
    if (info.status !== "OK") throw new Error(info.comment || "Codeforces profile unavailable");
    if (ratings.status !== "OK") throw new Error(ratings.comment || "Codeforces ratings unavailable");
    if (submissions.status !== "OK") throw new Error(submissions.comment || "Codeforces submissions unavailable");
    const user = info.result[0];
    const solvedProblems = new Set();
    for (const submission of submissions.result || []) {
      if (submission.verdict === "OK" && submission.problem) {
        solvedProblems.add(`${submission.problem.contestId || "gym"}-${submission.problem.index || ""}`);
      }
    }
    const contestHistory = ratings.result || [];
    const bestRank = contestHistory.reduce((best, item) =>
      best === null || item.rank < best ? item.rank : best, null);
    res.setHeader("Cache-Control", "s-maxage=900, stale-while-revalidate=3600");
    return res.status(200).json({
      rating: user.rating ?? null,
      rank: user.rank ?? null,
      maxRating: user.maxRating ?? null,
      solved: solvedProblems.size,
      contests: contestHistory.length,
      bestRank
    });
  } catch (error) {
    res.setHeader("Cache-Control", "s-maxage=120, stale-while-revalidate=300");
    return res.status(200).json({ error: error.message || "Could not load Codeforces statistics" });
  }
}
