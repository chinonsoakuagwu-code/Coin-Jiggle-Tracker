import "./normal css.css"
import styles from "./my style.module.css"

function ComponentA(){
    return(
        <>
        <h1 className={styles.logo}>Cryptofy</h1>
        <p className={styles.pitch}>Crypto guide that cares about your feelings</p>
        <button className="btn">Hot new tokens</button>
        </>
    )
}

export default ComponentA;