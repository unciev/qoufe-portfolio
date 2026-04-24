import { useRef, useState, useEffect, Fragment } from "react";
import { Element } from "react-scroll";
import styles from "./Contacts.module.scss";
import { Button } from "../Button";
import { FaTelegram } from "react-icons/fa";

export const Contacts = () => {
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
      <Element name="contacts">
        <section className={styles.contacts}>
          <div
            ref={containerRef}
            className={`${styles.contacts__container} ${
              visible ? styles.visible : ""
            }`}
          >
            <h1 className={styles.contacts__title}>Контакты</h1>
            <Button
              href="https://t.me/qoufe"
              variant="primary"
              external
              className={visible ? "visible" : ""}
            >
              <FaTelegram style={{ marginRight: "0.5rem" }} />
              @qoufe
            </Button>

            <div className={styles.contacts__content}>
              <p>Только частные лица | Только через Telegram</p>
              <p>
                Ответ в течение 2-12 часов | Каждый проект рассматривается
                отдельно
              </p>
            </div>
          </div>
        </section>
      </Element>
    </Fragment>
  );
};
