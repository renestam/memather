const Layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div>
        <div>Dashboard Navbar</div>
        {children}
    </div>
  )
}

export default Layout