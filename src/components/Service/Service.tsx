import { Fragment } from "react/jsx-runtime";
import styles from "./Service.module.scss";
import { Element } from "react-scroll";
import { useRef, useState, useEffect } from "react";
import { Card } from "@/components/Card";

export const Service = () => {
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
      <Element name="service">
        <section className={styles.service}>
          <div
            ref={containerRef}
            className={`${styles.service__container} ${
              visible ? styles.visible : ""
            }`}
          >
            <h1 className={styles.service__title}>Услуги</h1>

            <div className={styles.service__content}>
              <Card
                type="primary"
                image="Graduation Cap"
                title="Личное обучение OSINT"
                description="12 занятий в неделю по 3 урока × 1 час. Полное погружение в методы и инструменты открытой разведки."
                price={1200}
                note="Зимняя скидка!"
              />

              <Card
                type="primary"
                image="Lock"
                title="Приватный канал НАВСЕГДА"
                description="Эксклюзивный доступ к закрытому каналу с контентом и обновлениями."
                price={800}
                note="15 дней: 500 ₽ | 1 день: 80 ₽"
              />

              <Card
                type="primary"
                image="User Shield"
                title="Приватные услуги"
                description="Конфиденциальные консультации и решения под ключ. Полная анонимность и безопасность."
                price="Индивидуально"
              />

              <Card
                type="primary"
                image="Search"
                title="OSINT-аудит"
                description="Комплексный анализ цифрового следа. Выявление уязвимостей приватности и стратегия их устранения."
                price="3000 - 5000 ₽"
              />

              <Card
                type="primary"
                image="Exclamation Triangle"
                title="Кибер-расследования"
                description="Расследование кибербуллинга, шантажа, преследования. Полный сбор доказательной базы."
                price="500 - 10 000 ₽"
              />

              <Card
                type="primary"
                image="Mask"
                title="Фейк-личность + Анонимность"
                description="Создание правдоподобной цифровой личности с полной цепочкой анонимности для специальных задач."
                price={400}
              />
            </div>
          </div>
        </section>
      </Element>
    </Fragment>
  );
};
