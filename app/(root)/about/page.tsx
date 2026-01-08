export default async function Page() {
  const response = await fetch('http://localhost:3000/api/books/3');
  const message = JSON.stringify(await response.json(), null);

  return (
    <div>
        <h1>About</h1>
        <div>{message}</div>
    </div>
  );
}
 