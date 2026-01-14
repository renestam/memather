const Section = ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => {
  return (
    <section>
        <div className='flex justify-center p-4 lg:px-10 bg-bg'>
            <div className='max-w-5xl w-full'>
              {children}
            </div>
        </div>
    </section>
  )
}

export default Section;
