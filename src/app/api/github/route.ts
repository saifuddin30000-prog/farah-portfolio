import { Octokit } from "octokit";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const octokit = new Octokit({ auth: process.env.GITHUB_TOKEN });

    const { data } = await octokit.request("GET /user/repos", {
      sort: "updated",
      per_page: 20,
      visibility: "all",
    });

    const repos = data
      .filter((repo) => !repo.fork)
      .map((repo) => ({
        name: repo.name.replace(/-/g, " "),
        rawName: repo.name,
        description: repo.description || "No description provided.",
        stars: repo.stargazers_count,
        language: repo.language || "Code",
        // Private repo ka URL frontend ko bhejne ki zaroorat nahi
        url: repo.private ? "" : repo.html_url,
        homepage: repo.homepage || "",
        isPrivate: repo.private,
      }));

    return NextResponse.json(repos);
  } catch (error: any) {
    console.error("GITHUB API ERROR:", error.message);
    return NextResponse.json(
      { error: "Failed to fetch repos", details: error.message },
      { status: 500 }
    );
  }
}