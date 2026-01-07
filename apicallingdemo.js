// API calls with the help of JS
// With the help of Async and Await
const toDosData = async () => {
  try {
    const result = await fetch("https://jsonplaceholder.typicode.com/todos");
    let data = await result.json();
    console.log(data);
  } catch (error) {
    console.log(error);
  }
};
toDosData();
