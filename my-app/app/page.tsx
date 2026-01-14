import Image from "next/image";
import PlayerStats from "@/components/ui/playerstats";

export default async function Home() {
  const data = await fetch('https://api.gametools.network/bf6/stats/?categories=multiplayer&raw=false&format_values=true&name=iiTzArcur&playerid=794397421&nucleus_id=2800753812&platform=pc&skip_battlelog=true')
  const stats = await data.json()
  console.log(stats)
  // return (
  //   <ul>
  //     {posts.map((post) => (
  //       <li key={post.id}>{post.title}</li>
  //     ))}
  //   </ul>
  // )
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-center bg-white dark:bg-black sm:items-start">
        <div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
          <h1 className="max-w-xs text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
            Get your stats bellow
          </h1>
          <p className="max-w-md text-lg leading-8 text-zinc-600 dark:text-zinc-400">
            see how you can gain the upper hand{" "}
            <a
              href="https://vercel.com/templates?framework=next.js&utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
              className="font-medium text-zinc-950 dark:text-zinc-50"
            >
              Fill in the form below
            </a>{" "}
            or keep{" "}
            <a
              href="https://nextjs.org/learn?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
              className="font-medium text-zinc-950 dark:text-zinc-50"
            >
              Ratting
            </a>{" "}
            along.
          </p>
          <div className="flex items-center gap-2">
            <PlayerStats />
          </div>
        </div>
      </main>
    </div>
  );
}
