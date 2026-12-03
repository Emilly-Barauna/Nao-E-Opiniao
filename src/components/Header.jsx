import Styles from '../css/Header.module.css'
import { Link } from 'react-router-dom'
import Logo from '../assets/logo-nao-e-opiniao.png'

function Header() {
  return (
    <header className={Styles.header}>
      <Link className={Styles.logo} to="/">
        <img
          className={Styles.logoImagem}
          src={Logo}
          alt="Não É Opinião"
        />
      </Link>

      <nav className={Styles.menu} aria-label="Menu principal">
        <Link to="/">Início</Link>
        <a href="#temas">Temas</a>
    
      </nav>

    </header>
  )
}

export default Header