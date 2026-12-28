import styles from "./MoviePosters.module.css";

function MoviePosters({ left, center, right }) {
    return (
        <div className={styles.posterContainer}>
            <img
                src={left}
                className={`${styles.poster} ${styles.left}`}
            />

            <img
                src={center}
                className={`${styles.poster} ${styles.center}`}
            />

            <img
                src={right}
                className={`${styles.poster} ${styles.right}`}
            />
        </div>
    );
}

export default MoviePosters;