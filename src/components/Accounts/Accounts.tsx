import { Fragment } from "react/jsx-runtime";
import { Element } from "react-scroll";
import styles from "./Accounts.module.scss";
import { useRef, useState, useEffect } from "react";
import { Card } from "../Card";

export const Accounts = () => {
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
      <Element name="accounts">
        <section className={styles.accounts}>
          <div
            ref={containerRef}
            className={`${styles.accounts__container} ${
              visible ? styles.visible : ""
            }`}
          >
            <h1 className={styles.accounts__title}>Виртуальные аккаунты</h1>

            <div className={styles.accounts__content}>
              <Card
                type="secondary"
                title="ВКонтакте"
                description="Готовые виртуальные аккаунты."
                price={150}
                image="VK"
              />
              <Card
                type="secondary"
                title="Telegram"
                description="Новые регистрации."
                price={"от 120 ₽"}
                image="Telegram"
              />
              <Card
                type="secondary"
                title="WhatsApp"
                description="Рабочие аккаунты."
                price={"от 120 ₽"}
                image="WhatsApp"
              />
              <Card
                type="secondary"
                title="Discord"
                description="Различные регионы."
                price={"от 50 ₽"}
                image="Discord"
              />
            </div>
          </div>
        </section>
      </Element>
    </Fragment>
  );
};
