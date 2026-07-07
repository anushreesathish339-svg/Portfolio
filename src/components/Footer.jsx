export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-content">
        <h3>Anushree Gowda</h3>

        <p>Learning, building, and improving through practical web projects.</p>

        <p className="copyright">
          Copyright {new Date().getFullYear()} Anushree Gowda. Built with React.
        </p>
      </div>
    </footer>
  );
}
