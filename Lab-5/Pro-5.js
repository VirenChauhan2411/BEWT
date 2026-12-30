// Create a new URL object with base, then append pathname and query, also print
// the final URL.

const base = "https://github.com/VirenChauhan2411/FEWT";

const url = new URL(base);


url.pathname = "/student/profile";

url.searchParams.append("name", "Viren");
url.searchParams.append("branch", "CSE");

console.log("Final URL:", url.href);