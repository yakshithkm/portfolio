function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="container footer-content">
        <p>© {year} Yakshith K M. Built with care in React.</p>
        <a href="#top">Back to top</a>
      </div>
    </footer>
  )
}

export default Footer
