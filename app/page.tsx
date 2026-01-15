import Link from "next/link";

const HomePage = () => {
  return (
    <div className='flex justify-center p-20'>
        <div className='max-w-5xl w-full'>
          <h1>This is MeMather!</h1>
          <p>Some crazy shit is about to happen on this website, so buckle up!</p>
          <p>/Arvid</p>
          <Link href="/practice">Practice</Link>
        </div>
    </div>
  )
}

export default HomePage;
