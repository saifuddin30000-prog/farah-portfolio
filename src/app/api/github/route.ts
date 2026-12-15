import { Octokit } from "octokit";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const octokit = new Octokit({ auth: process.env.GITHUB_TOKEN });
    
    const { data } = await octokit.request("GET /user/repos", {
      sort: "updated",
      per_page: 10,
    });

    const repos = data
      .filter((repo) => !repo.fork)
      .map((repo) => ({
        name: repo.name.replace(/-/g, " "),
        description: repo.description || "No description provided.",
        stars: repo.stargazers_count,
        language: repo.language || "Code",
        url: repo.html_url,
        homepage: repo.homepage || "", // <-- Live project URL
      }));

    return NextResponse.json(repos);
  } catch (error: any) {
    console.error("GITHUB API ERROR:", error.message);
    return NextResponse.json({ error: "Failed to fetch repos" }, { status: 500 });
  }
}