import { Fragment, useEffect, useState } from "react";
import { Element, Link } from "react-scroll";
import styles from "./Header.module.scss";
import {
  checkDevice,
  subscribeToDeviceChange,
  type DeviceType,
} from "@/utils/checkDevice.utils";

interface LinkItem {
  title: string;
  link: string;
}

export const Header = () => {
  const [device, setDevice] = useState<DeviceType>("desktop");

  const linksArray: LinkItem[] = [
    { title: "ОБО МНЕ", link: "about" },
    { title: "УСЛУГИ", link: "service" },
    { title: "АККАУНТЫ", link: "accounts" },
    { title: "КОНТАКТЫ", link: "contacts" },
  ];

  useEffect(() => {
    setDevice(checkDevice());

    const unsubscribe = subscribeToDeviceChange((newDevice) => {
      setDevice(newDevice);
    });

    return unsubscribe;
  }, []);

  return (
    <Fragment>
      <Element name="header">
        <section className={styles.header}>
          <div className={styles.header__container}>
            <div className={styles.header__content}>
              <div className={styles.header__logo}>
                <div className={styles.header__title}>qoufe</div>
                <div className={styles.header__logoLine}></div>
              </div>

              {device !== "mobile" && (
                <nav className={styles.header__links}>
                  {linksArray.map((link, index) => (
                    <div key={index} className={styles.header__item}>
                      <span className={styles.header__text}>
                        <Link to={link.link} smooth={true} duration={1000}>{link.title}</Link>
                      </span>
                      <span className={styles.header__itemLine}></span>
                    </div>
                  ))}
                </nav>
              )}
            </div>
          </div>
        </section>
      </Element>
    </Fragment>
  );
};
