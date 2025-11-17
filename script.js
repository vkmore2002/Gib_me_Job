let query = document.getElementById("query");
let country = document.getElementById("country");

let resultDiv = document.getElementById("job-result");

document
  .getElementById("job-form")
  .addEventListener("submit", function (event) {
    event.preventDefault();
    let query = document.getElementById("query").value;
    let country = document.getElementById("country").value;
    fetchJob(query, country);
  });

const fetchJob = async (query, country) => {
  let loadingPara = document.getElementById("loading");
  loadingPara.style.display = "block";

  let queryParam = query.trim() === "" ? "Developer Jobs In Pune" : query;
  queryParam = queryParam.replace(/\s+/g, "%20");
  let countryParam = country.trim() === "" ? "in" : country;
  countryParam = country.replace(/\s+/g, "%20");

  const url = `https://jsearch.p.rapidapi.com/search?query=${queryParam}&page=1&num_pages=1&country=${countryParam}&date_posted=all`;
  const options = {
    method: "GET",
    headers: {
      "x-rapidapi-key": "c97f4f524emsh8ac3d91d81a518dp1e5b77jsndf3091579ea5",
      "x-rapidapi-host": "jsearch.p.rapidapi.com",
    },
  };

  try {
    const response = await fetch(url, options);
    const result = await response.json();
    const resultArray = result.data;

    let output = `<h2>Job Results:</h2>`;
    resultArray.map((job) => {
      output += `<div class = "job-card">
        <h3>${job.job_title}</h3>
        <p><strong>Company:</strong> ${job.employer_name}</p>
        <p><strong>Location:</strong> ${job.job_city}, ${job.job_country}</p>
        <p><strong>Posted:</strong> ${job.job_posted_at_datetime_utc}</p>
        <a href="${job.job_apply_link}" target="_blank">Apply Here</a>
      </div>`;

      loadingPara.style.display = "none";
      document.getElementById("job-result").innerHTML = output;
    });
  } catch (error) {
    console.error(error);
  }
};
