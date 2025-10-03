type User = {
  id: string;
  name: string;
  username: string;
  email: string;
  phone: string;
};

export default async function ServerClinet() {
  const response = await fetch("https://jsonplaceholder.typicode.com/users");

  const users: User[] = await response.json();

  return (
    <div>
      <ul>
        {users.map((user) => (
          <li key={user.id}>
            <div>{user.name}</div>
            <div>{user.email}</div>
          </li>
        ))}
      </ul>
    </div>
  );
}
