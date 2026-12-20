import { Turbine } from "./Fleetdata";


export async function fetchIssues(): Promise<Turbine[]> {
  const allIssues: Turbine[] = [];
  let page = 1;

  while (true) {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/issues?page=${page}`);
    const data = await res.json();
    if (data.issues.length === 0) {
      break;
    }
    allIssues.push(...data.issues);
    page = page + 1;
  }
  return allIssues;
}
