async function getUser(id) {
  const res = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`, {
    cache: "no-store",
  });

  if (!res.ok) {
    return null;
  }

  console.log(res, "res");
  return res.json();
}

export default async function UserDetailsPage({ params }) {
  const { id } = await params;
  const user = await getUser(id);

  if (!user) {
    return <h2>User not found</h2>;
  }

  return (
    <div>
      <h2>👤 User Details</h2>

      <p>
        <strong>Name:</strong> {user.name}
      </p>
      <p>
        <strong>Email:</strong> {user.email}
      </p>
      <p>
        <strong>Company:</strong> {user.company.name}
      </p>
    </div>
  );
}
