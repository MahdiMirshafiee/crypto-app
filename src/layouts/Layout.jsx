import styles from './Layout.module.css'

function Layout({children}) {
  return <>
  <header className={styles.header}>
    <h1>Crypto App</h1>
    <p>Top 100 crypto price data </p>
  </header>
  {children}
  <footer className={styles.footer}>
    <p>
        Developed by mirpoker🦧 with ❤️
    </p>
  </footer>
  </>
}

export default Layout