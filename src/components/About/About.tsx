import { Fragment, useEffect, useRef, useState } from "react";
import { Element } from "react-scroll";
import styles from "./About.module.scss";

export const About = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!containerRef.current) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 },
    );

    observer.observe(containerRef.current);

    return () => observer.disconnect();
  }, []);

  return (
    <Fragment>
      <Element name="about">
        <section className={styles.about}>
          <div
            ref={containerRef}
            className={`${styles.about__container} ${
              visible ? styles.visible : ""
            }`}
          >
            <h2 className={styles.about__title}>Обо мне</h2>

            <div className={styles.about__content}>
              <div className={styles.about__text}>
                <p>
                  Меня зовут Александр, я занимаюсь OSINT около 5 лет. Начал с
                  интереса к информационной безопасности и постепенно развил
                  навыки в открытой разведке.
                </p>
                <p>
                  Я не работаю с компаниями и корпорациями — только
                  индивидуальные заказы от частных лиц. Каждый проект
                  рассматриваю отдельно, оценивая сложность и этичность задачи.
                </p>
                <p>
                  Мой подход — минимализм. Никакой лишней информации, никаких
                  пустых обещаний. Только конкретные решения.
                </p>
              </div>

              <div className={styles.about__info}>
                <div className={styles.about__info__item}>
                  <h3 className={styles.about__info__title}>СТАЖ</h3>
                  <p className={styles.about__info__description}>
                    Более 5 лет в OSINT. Постоянно изучаю новые методы и
                    подходы. Каждый проект — новый опыт.
                  </p>
                </div>
                <div className={styles.about__info__item}>
                  <h3 className={styles.about__info__title}>КЛИЕНТЫ</h3>
                  <p className={styles.about__info__description}>
                    Работаю только с частными лицами. Не сотрудничаю с
                    компаниями и корпорациями.
                  </p>
                </div>
                <div className={styles.about__info__item}>
                  <h3 className={styles.about__info__title}>ПРИНЦИПЫ</h3>
                  <p className={styles.about__info__description}>
                    Этика прежде всего. Конфиденциальность. Чёткое понимание
                    задачи. Результат вместо обещаний.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </Element>
    </Fragment>
  );
};
