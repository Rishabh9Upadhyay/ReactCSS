import React from 'react'
// import '../styles/Header.css'
import styles from './Header.module.css'

const Header = () => {
  return (
    <div className={styles.header}>
      <h3>Rishabh Upadhyay</h3>
      <button>Login</button>
    </div>
  )
}

export default Header
