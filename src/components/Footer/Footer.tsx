import { Fragment } from "react/jsx-runtime";
import styles from "./Footer.module.scss";
import { Element, Link } from "react-scroll";

interface LinkItem {
  title: string;
  link: string;
}

export const Footer = () => {
  const linksArray: LinkItem[] = [
    { title: "ОБО МНЕ", link: "about" },
    { title: "УСЛУГИ", link: "service" },
    { title: "АККАУНТЫ", link: "accounts" },
    { title: "КОНТАКТЫ", link: "contacts" },
  ];

  return (
    <Fragment>
      <Element name="footer">
        <section className={styles.footer}>
          <div className={styles.footer__container}>
            <div className={styles.footer__content}>
              <h1 className={styles.footer__logo}>qoufe</h1>
              <div className={styles.footer__links}>
                {linksArray.map((link, index) => (
                  <div key={index} className={styles.footer__item}>
                    <span className={styles.footer__text}>
                      <Link to={link.link} smooth={true} duration={1000}>
                        {link.title}
                      </Link>
                    </span>
                  </div>
                ))}
              </div>
            </div>
            <div className={styles.footer__year}>
              {new Date().getFullYear()}
            </div>
            <div className={styles.footer__copyright}>qoufe | OSINT для частный лиц</div>
          </div>
        </section>
      </Element>
    </Fragment>
  );
};
