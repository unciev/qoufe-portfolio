import { Fragment } from "react/jsx-runtime";
import { Element } from "react-scroll";
import styles from "./Hero.module.scss";

export const Hero = () => {
  return (
    <Fragment>
      <Element name="hero">
        <section className={styles.hero}>
          <div className={styles.hero__container}>
            <div className={styles.hero__content}>
              <h1 className={styles.hero__title}>
                <span
                  className={styles.hero__line}
                  style={{ "--i": 0 } as React.CSSProperties}
                >
                  СЕГОДНЯ У ТЕБЯ
                </span>

                <span
                  className={styles.hero__line}
                  style={{ "--i": 1 } as React.CSSProperties}
                >
                  ЕСТЬ ШАНС БЫТЬ
                </span>

                <span
                  className={styles.hero__line}
                  style={{ "--i": 2 } as React.CSSProperties}
                >
                  ЛУЧШЕ
                </span>
              </h1>
            </div>
          </div>
        </section>
      </Element>
    </Fragment>
  );
};
