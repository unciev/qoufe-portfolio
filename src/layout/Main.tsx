import { About } from "@/components/About";
import { Accounts } from "@/components/Accounts";
import { Contacts } from "@/components/Contacts";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Service } from "@/components/Service";

import { useComeBackTitle } from "@/hooks/useComeBackTitle";
import { Fragment } from "react/jsx-runtime";

export const Main = () => {
  useComeBackTitle();

  return (
    <Fragment>
      <Header />
      <Hero />
      <About />
      <Service />
      <Accounts />
      <Contacts />
      <Footer />
    </Fragment>
  );
};
