import Counter from "./components/Counter";
import Link from "next/link";

export default function Home() {
  return (
    <div>
      <main></main>
      <h1>🏠 Home Page</h1>
      <Counter />

      <br />
      <Link href="/users">Go to Users</Link>
    </div>
  );
}
