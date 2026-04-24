import styles from "./Card.module.scss";
import {
  FaGraduationCap,
  FaLock,
  FaUserShield,
  FaSearch,
  FaExclamationTriangle,
  FaMask,
  FaVk,
  FaTelegram,
  FaWhatsapp,
  FaDiscord,
} from "react-icons/fa";

type CardType = "primary" | "secondary";

type CardImage =
  | "Graduation Cap"
  | "Lock"
  | "User Shield"
  | "Search"
  | "Exclamation Triangle"
  | "Mask"
  | "VK"
  | "Telegram"
  | "WhatsApp"
  | "Discord";

interface CardProps {
  type: CardType;
  title: string;
  description: string;
  price: string | number;
  note?: string;
  image?: CardImage;
}

const iconMap: Record<CardImage, React.ReactNode> = {
  "Graduation Cap": <FaGraduationCap />,
  Lock: <FaLock />,
  "User Shield": <FaUserShield />,
  Search: <FaSearch />,
  "Exclamation Triangle": <FaExclamationTriangle />,
  Mask: <FaMask />,
  VK: <FaVk />,
  Telegram: <FaTelegram />,
  WhatsApp: <FaWhatsapp />,
  Discord: <FaDiscord />,
};

export const Card = ({
  type,
  title,
  description,
  price,
  note,
  image,
}: CardProps) => {
  return (
    <div
      className={`${styles.card} ${
        type === "primary" ? styles.card__primary : styles.card__secondary
      }`}
    >
      {image && <div className={styles.card__icon}>{iconMap[image]}</div>}

      <h3 className={styles.card__title}>{title}</h3>

      <p className={styles.card__description}>{description}</p>

      <span className={styles.card__price}>
        {typeof price === "number" ? `${price} ₽` : price}
      </span>

      {note && <span className={styles.card__note}>{note}</span>}
    </div>
  );
};
