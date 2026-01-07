// API calling logic with Async and Await
const getDetails = async () => {
  // Request data Gathering logic
  let userId = document.getElementById("userid").value;
  let para = document.getElementById("simple");
  let result = document.getElementById("sample");

  // Validation Logic
  if (userId.trim() === "") {
    alert("Please enter user ID");
    return;
  }

  para.style.display = "block";

  try {
    // Business Logic
    const [userResult, postResult] = await Promise.all([
      fetch(`https://jsonplaceholder.typicode.com/users/${userId}`),
      fetch(`https://jsonplaceholder.typicode.com/posts?userId=${userId}`),
    ]);

    const userData = await userResult.json();
    const postData = await postResult.json();

    // Check if user exists
    if (!userData.id) {
      result.innerHTML = "<h3>User not found</h3>";
      return;
    }

    result.innerHTML = `
      <h3>${userData.name}</h3>
      <p>${userData.email}</p>
      <h4>Posts (${postData.length})</h4>
      <ul>
        ${postData.map((post) => `<li>${post.title}</li>`).join("")}
      </ul>
    `;
  } catch (error) {
    result.innerHTML = "<h3>Something went wrong</h3>";
  }
};
