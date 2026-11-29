# Abhyuday Narayan Vaishnav — Portfolio

A responsive portfolio inspired by the reference structure shared in chat:
- Click-and-hold intro with skip option
- Name-led hero and compact anchor navigation
- Numbered About, Work, Focus, Profiles, Open Source and Contact sections
- Dark editorial styling with neon-green accents
- Live GitHub, Codeforces and LeetCode profile data (when their public endpoints respond)

## Run and deploy

This project uses Vercel serverless API routes. For the live profile cards to work, deploy it to Vercel rather than opening `index.html` directly.

1. Extract the ZIP.
2. Create a GitHub repository and upload all files, including the `api` folder.
3. Import the repository at https://vercel.com/new
4. Deploy using the default settings.
5. Share the generated public Vercel URL.

## Profile data

- GitHub stats and recent public repositories: GitHub public REST API.
- Codeforces solved count, rating and rank: official Codeforces API. Solved count is calculated from the submissions returned by the API.
- LeetCode solved breakdown: unofficial LeetCode GraphQL endpoint. This can change or restrict automated requests; profile links remain available if the endpoint stops working.
- API responses are cached for 15 minutes when supported by Vercel's edge cache.

## Personal details

- No email address was supplied, so no email is displayed.
- No major projects, certifications or work experience have been claimed. The Work section is written as an honest build-in-progress log.
- Replace or expand the Work section as real projects are completed.
